package com.mvp.jobxpa.common.geo;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.InetAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class CurrencyService {

    public static final String INR = "INR";
    public static final String USD = "USD";
    public static final Set<String> SUPPORTED_CURRENCIES = Set.of(INR, USD);
    private static final Duration CACHE_TTL = Duration.ofHours(24);
    private static final Pattern INR_RATE_PATTERN = Pattern.compile("\"INR\"\\s*:\\s*([0-9]+(?:\\.[0-9]+)?)");

    private final String defaultCountry;
    private final BigDecimal fallbackUsdToInr;
    private final HttpClient httpClient;
    private final Map<String, CachedCountry> ipCache = new ConcurrentHashMap<>();
    private final AtomicBoolean refreshingFx = new AtomicBoolean(false);
    private volatile CachedRate cachedUsdToInr;

    public CurrencyService(
            @Value("${app.geo.default-country:IN}") String defaultCountry,
            @Value("${app.currency.usd-to-inr:84.0}") BigDecimal fallbackUsdToInr) {
        this.defaultCountry = normalizeCountry(defaultCountry, "IN");
        this.fallbackUsdToInr = fallbackUsdToInr != null && fallbackUsdToInr.signum() > 0
                ? fallbackUsdToInr
                : new BigDecimal("84.0");
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(2))
                .build();
    }

    public CurrencyInfoResponse resolveCurrency(HttpServletRequest request) {
        String countryCode = resolveCountryCode(request);
        String currency = "IN".equals(countryCode) ? INR : USD;
        String symbol = INR.equals(currency) ? "₹" : "$";
        return CurrencyInfoResponse.builder()
                .currency(currency)
                .countryCode(countryCode)
                .symbol(symbol)
                .build();
    }

    public String resolveCurrencyCode(HttpServletRequest request) {
        return resolveCurrency(request).currency();
    }

    public boolean isSupportedCurrency(String currency) {
        return currency != null && SUPPORTED_CURRENCIES.contains(currency.trim().toUpperCase());
    }

    @EventListener(ApplicationReadyEvent.class)
    public void warmUpFxRate() {
        refreshFxRateAsync();
    }

    public BigDecimal getUsdToInrRate() {
        CachedRate current = cachedUsdToInr;
        if (current != null && current.expiresAt().isAfter(Instant.now())) {
            return current.rate();
        }
        refreshFxRateAsync();
        return current != null ? current.rate() : fallbackUsdToInr.setScale(2, RoundingMode.HALF_UP);
    }

    private void refreshFxRateAsync() {
        if (!refreshingFx.compareAndSet(false, true)) {
            return;
        }
        CompletableFuture.runAsync(() -> {
            try {
                BigDecimal fetched = fetchLiveUsdToInrRate();
                cachedUsdToInr = new CachedRate(fetched, Instant.now().plus(CACHE_TTL));
            } finally {
                refreshingFx.set(false);
            }
        });
    }

    public BigDecimal convert(BigDecimal amount, String fromCurrency, String toCurrency, BigDecimal usdToInrRate) {
        if (amount == null || amount.signum() == 0) {
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }
        String from = fromCurrency != null && USD.equalsIgnoreCase(fromCurrency.trim()) ? USD : INR;
        String to = toCurrency != null && USD.equalsIgnoreCase(toCurrency.trim()) ? USD : INR;
        if (from.equals(to)) {
            return amount.setScale(2, RoundingMode.HALF_UP);
        }
        if (USD.equals(from) && INR.equals(to)) {
            return amount.multiply(usdToInrRate).setScale(2, RoundingMode.HALF_UP);
        }
        return amount.divide(usdToInrRate, 2, RoundingMode.HALF_UP);
    }

    private BigDecimal fetchLiveUsdToInrRate() {
        try {
            HttpRequest httpRequest = HttpRequest.newBuilder()
                    .uri(URI.create("https://open.er-api.com/v6/latest/USD"))
                    .timeout(Duration.ofSeconds(2))
                    .GET()
                    .build();
            HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200 && response.body() != null) {
                Matcher matcher = INR_RATE_PATTERN.matcher(response.body());
                if (matcher.find()) {
                    BigDecimal rate = new BigDecimal(matcher.group(1));
                    if (rate.signum() > 0) {
                        return rate.setScale(2, RoundingMode.HALF_UP);
                    }
                }
            }
        } catch (Exception ex) {
            log.debug("FX rate lookup failed, using fallback {}: {}", fallbackUsdToInr, ex.getMessage());
        }
        return fallbackUsdToInr.setScale(2, RoundingMode.HALF_UP);
    }

    private String resolveCountryCode(HttpServletRequest request) {
        if (request == null) {
            return defaultCountry;
        }

        // 1. Prefer trusted CDN / proxy country headers (zero latency)
        String headerCountry = firstNonBlank(
                request.getHeader("CF-IPCountry"),
                request.getHeader("X-Country-Code"),
                request.getHeader("X-Vercel-IP-Country"));
        if (headerCountry != null && !"XX".equalsIgnoreCase(headerCountry) && !"T1".equalsIgnoreCase(headerCountry)) {
            return normalizeCountry(headerCountry, defaultCountry);
        }

        // 2. Extract client IP
        String ip = extractClientIp(request);
        if (ip == null || isPrivateOrLocal(ip)) {
            return defaultCountry;
        }

        // 3. Cached public IP lookup
        CachedCountry cached = ipCache.get(ip);
        if (cached != null && cached.expiresAt().isAfter(Instant.now())) {
            return cached.countryCode();
        }

        String lookedUp = lookupCountryByIp(ip);
        ipCache.put(ip, new CachedCountry(lookedUp, Instant.now().plus(CACHE_TTL)));
        return lookedUp;
    }

    private String lookupCountryByIp(String ip) {
        try {
            HttpRequest httpRequest = HttpRequest.newBuilder()
                    .uri(URI.create("https://ipapi.co/" + ip + "/country/"))
                    .timeout(Duration.ofSeconds(2))
                    .GET()
                    .build();
            HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200 && response.body() != null) {
                String code = response.body().trim().toUpperCase();
                if (code.matches("^[A-Z]{2}$")) {
                    return code;
                }
            }
        } catch (Exception ex) {
            log.debug("IP geo lookup failed for {}: {}", ip, ex.getMessage());
        }
        return defaultCountry;
    }

    private String extractClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        String realIp = request.getHeader("X-Real-IP");
        if (realIp != null && !realIp.isBlank()) {
            return realIp.trim();
        }
        return request.getRemoteAddr();
    }

    private boolean isPrivateOrLocal(String ip) {
        try {
            if ("0:0:0:0:0:0:0:1".equals(ip) || "::1".equals(ip) || "127.0.0.1".equals(ip)) {
                return true;
            }
            InetAddress addr = InetAddress.getByName(ip);
            return addr.isAnyLocalAddress()
                    || addr.isLoopbackAddress()
                    || addr.isLinkLocalAddress()
                    || addr.isSiteLocalAddress();
        } catch (Exception ex) {
            return true;
        }
    }

    private String normalizeCountry(String value, String fallback) {
        if (value == null)
            return fallback;
        String upper = value.trim().toUpperCase();
        return upper.matches("^[A-Z]{2}$") ? upper : fallback;
    }

    private String firstNonBlank(String... values) {
        for (String v : values) {
            if (v != null && !v.isBlank()) {
                return v.trim();
            }
        }
        return null;
    }

    private record CachedCountry(String countryCode, Instant expiresAt) {
    }

    private record CachedRate(BigDecimal rate, Instant expiresAt) {
    }
}
