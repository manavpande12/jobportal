package com.mvp.jobxpa.revenue.service.impl;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.common.geo.CurrencyService;
import com.mvp.jobxpa.revenue.dto.RevenueOverviewResponse;
import com.mvp.jobxpa.revenue.dto.RevenuePeriodSummary;
import com.mvp.jobxpa.revenue.dto.RevenueTrendPoint;
import com.mvp.jobxpa.revenue.dto.TopPayerResponse;
import com.mvp.jobxpa.revenue.service.AdminRevenueService;
import com.mvp.jobxpa.subscription.entity.Payment;
import com.mvp.jobxpa.subscription.enums.PaymentStatus;
import com.mvp.jobxpa.subscription.repository.PaymentRepository;
import com.mvp.jobxpa.user.entity.User;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminRevenueServiceImpl implements AdminRevenueService {

    private static final DateTimeFormatter DAY_LABEL = DateTimeFormatter.ofPattern("dd MMM");

    private final PaymentRepository paymentRepository;
    private final CurrencyService currencyService;

    @Override
    public RevenueOverviewResponse getOverview(String range, Integer year, String currency) {
        String normalizedRange = normalizeRange(range);
        String targetCurrency = normalizeCurrency(currency);
        BigDecimal usdToInrRate = currencyService.getUsdToInrRate();

        LocalDate today = LocalDate.now();
        int selectedYear = (year != null && year >= 2000 && year <= today.getYear() + 1) ? year : today.getYear();

        LocalDateTime startOfToday = today.atStartOfDay();
        LocalDateTime startOf7Days = today.minusDays(6).atStartOfDay();
        LocalDateTime startOfMonth = today.withDayOfMonth(1).atStartOfDay();
        LocalDateTime startOfSelectedYear = LocalDate.of(selectedYear, 1, 1).atStartOfDay();
        LocalDateTime endOfSelectedYear = LocalDate.of(selectedYear, 12, 31).atTime(23, 59, 59);

        LocalDateTime earliest = startOfSelectedYear.isBefore(startOf7Days) ? startOfSelectedYear : startOf7Days;
        List<Payment> payments = paymentRepository
                .findByStatusAndPaidAtGreaterThanEqualOrderByPaidAtAsc(PaymentStatus.SUCCESS, earliest);

        return RevenueOverviewResponse.builder()
                .range(normalizedRange)
                .year(selectedYear)
                .currency(targetCurrency)
                .usdToInrRate(usdToInrRate)
                .today(summarizeBetween(payments, startOfToday, null, targetCurrency, usdToInrRate))
                .last7Days(summarizeBetween(payments, startOf7Days, null, targetCurrency, usdToInrRate))
                .thisMonth(summarizeBetween(payments, startOfMonth, null, targetCurrency, usdToInrRate))
                .thisYear(summarizeBetween(payments, startOfSelectedYear, endOfSelectedYear, targetCurrency, usdToInrRate))
                .trend(buildTrend(payments, normalizedRange, today, selectedYear, targetCurrency, usdToInrRate))
                .build();
    }

    @Override
    public PageResponse<TopPayerResponse> getTopPayers(int page, int size, String currency) {
        String targetCurrency = normalizeCurrency(currency);
        BigDecimal usdToInrRate = currencyService.getUsdToInrRate();
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 50);

        List<Payment> payments = paymentRepository.findByStatus(PaymentStatus.SUCCESS);
        Map<UUID, PayerAccumulator> byUser = new LinkedHashMap<>();

        for (Payment p : payments) {
            User user = p.getSubscription().getUser();
            PayerAccumulator acc = byUser.computeIfAbsent(user.getId(), id -> new PayerAccumulator(user));
            acc.add(p, currencyService, targetCurrency, usdToInrRate);
        }

        List<TopPayerResponse> sorted = byUser.values().stream()
                .map(PayerAccumulator::toResponse)
                .sorted(Comparator.comparing(TopPayerResponse::totalPaid).reversed())
                .toList();

        int totalElements = sorted.size();
        int totalPages = totalElements == 0 ? 0 : (int) Math.ceil((double) totalElements / safeSize);
        int fromIndex = Math.min(safePage * safeSize, totalElements);
        int toIndex = Math.min(fromIndex + safeSize, totalElements);
        List<TopPayerResponse> slice = sorted.subList(fromIndex, toIndex);

        return new PageResponse<>(
                slice,
                safePage,
                safeSize,
                totalElements,
                totalPages,
                safePage == 0,
                totalPages == 0 || safePage >= totalPages - 1,
                slice.isEmpty());
    }

    private String normalizeRange(String range) {
        if (range == null) return "month";
        return switch (range.toLowerCase(Locale.ROOT)) {
            case "today", "7d", "month", "year" -> range.toLowerCase(Locale.ROOT);
            default -> "month";
        };
    }

    private String normalizeCurrency(String currency) {
        if (currency == null || currency.isBlank()) return CurrencyService.INR;
        return CurrencyService.USD.equalsIgnoreCase(currency.trim()) ? CurrencyService.USD : CurrencyService.INR;
    }

    private RevenuePeriodSummary summarizeBetween(
            List<Payment> payments,
            LocalDateTime since,
            LocalDateTime until,
            String targetCurrency,
            BigDecimal usdToInrRate) {
        BigDecimal gross = BigDecimal.ZERO;
        BigDecimal fee = BigDecimal.ZERO;
        BigDecimal tax = BigDecimal.ZERO;
        BigDecimal net = BigDecimal.ZERO;
        long count = 0;

        for (Payment p : payments) {
            if (p.getPaidAt() == null || p.getPaidAt().isBefore(since)) continue;
            if (until != null && p.getPaidAt().isAfter(until)) continue;

            // Razorpay India always reports gatewayFee & gatewayTax in INR
            BigDecimal amount = currencyService.convert(safe(p.getAmount()), p.getCurrency(), targetCurrency, usdToInrRate);
            BigDecimal pFee = currencyService.convert(safe(p.getGatewayFee()), CurrencyService.INR, targetCurrency, usdToInrRate);
            BigDecimal pTax = currencyService.convert(safe(p.getGatewayTax()), CurrencyService.INR, targetCurrency, usdToInrRate);
            BigDecimal pNet = amount.subtract(pFee);

            gross = gross.add(amount);
            fee = fee.add(pFee);
            tax = tax.add(pTax);
            net = net.add(pNet);
            count++;
        }

        return RevenuePeriodSummary.builder()
                .gross(gross)
                .fee(fee)
                .tax(tax)
                .net(net)
                .count(count)
                .build();
    }

    private List<RevenueTrendPoint> buildTrend(
            List<Payment> payments,
            String range,
            LocalDate today,
            int selectedYear,
            String targetCurrency,
            BigDecimal usdToInrRate) {
        Map<String, Bucket> buckets = new LinkedHashMap<>();

        if ("today".equals(range)) {
            for (int hour = 0; hour < 24; hour += 3) {
                buckets.put(String.format("%02dh", hour), new Bucket());
            }
            LocalDateTime start = today.atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                int slot = (p.getPaidAt().getHour() / 3) * 3;
                buckets.get(String.format("%02dh", slot)).add(p, currencyService, targetCurrency, usdToInrRate);
            }
        } else if ("7d".equals(range)) {
            for (int i = 6; i >= 0; i--) {
                buckets.put(today.minusDays(i).format(DAY_LABEL), new Bucket());
            }
            LocalDateTime start = today.minusDays(6).atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                Bucket b = buckets.get(p.getPaidAt().toLocalDate().format(DAY_LABEL));
                if (b != null) b.add(p, currencyService, targetCurrency, usdToInrRate);
            }
        } else if ("year".equals(range)) {
            for (Month month : Month.values()) {
                buckets.put(month.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), new Bucket());
            }
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().getYear() != selectedYear) continue;
                String label = p.getPaidAt().getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                Bucket b = buckets.get(label);
                if (b != null) b.add(p, currencyService, targetCurrency, usdToInrRate);
            }
        } else {
            int daysInMonth = today.getDayOfMonth();
            for (int day = 1; day <= daysInMonth; day++) {
                buckets.put(String.valueOf(day), new Bucket());
            }
            LocalDateTime start = today.withDayOfMonth(1).atStartOfDay();
            for (Payment p : payments) {
                if (p.getPaidAt() == null || p.getPaidAt().isBefore(start)) continue;
                Bucket b = buckets.get(String.valueOf(p.getPaidAt().getDayOfMonth()));
                if (b != null) b.add(p, currencyService, targetCurrency, usdToInrRate);
            }
        }

        List<RevenueTrendPoint> points = new ArrayList<>();
        buckets.forEach((label, b) -> points.add(RevenueTrendPoint.builder()
                .label(label)
                .gross(b.gross)
                .net(b.net)
                .count(b.count)
                .build()));
        return points;
    }

    private BigDecimal safe(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }

    private static class Bucket {
        BigDecimal gross = BigDecimal.ZERO;
        BigDecimal net = BigDecimal.ZERO;
        long count = 0;

        void add(Payment p, CurrencyService currencyService, String targetCurrency, BigDecimal usdToInrRate) {
            BigDecimal rawAmount = p.getAmount() != null ? p.getAmount() : BigDecimal.ZERO;
            BigDecimal rawFee = p.getGatewayFee() != null ? p.getGatewayFee() : BigDecimal.ZERO;
            BigDecimal convertedGross = currencyService.convert(rawAmount, p.getCurrency(), targetCurrency, usdToInrRate);
            BigDecimal convertedFee = currencyService.convert(rawFee, CurrencyService.INR, targetCurrency, usdToInrRate);
            gross = gross.add(convertedGross);
            net = net.add(convertedGross.subtract(convertedFee));
            count++;
        }
    }

    private static class PayerAccumulator {
        final UUID userId;
        final String fullName;
        final String email;
        final String profilePictureUrl;
        BigDecimal totalPaid = BigDecimal.ZERO;
        BigDecimal totalFee = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;
        BigDecimal netAmount = BigDecimal.ZERO;
        long paymentCount = 0;
        LocalDateTime lastPaidAt;

        PayerAccumulator(User user) {
            this.userId = user.getId();
            this.fullName = (user.getFirstName() + " " + user.getLastName()).trim();
            this.email = user.getEmail();
            this.profilePictureUrl = user.getProfilePictureUrl();
        }

        void add(Payment p, CurrencyService currencyService, String targetCurrency, BigDecimal usdToInrRate) {
            BigDecimal rawAmount = p.getAmount() != null ? p.getAmount() : BigDecimal.ZERO;
            BigDecimal rawFee = p.getGatewayFee() != null ? p.getGatewayFee() : BigDecimal.ZERO;
            BigDecimal rawTax = p.getGatewayTax() != null ? p.getGatewayTax() : BigDecimal.ZERO;

            BigDecimal convertedAmount = currencyService.convert(rawAmount, p.getCurrency(), targetCurrency, usdToInrRate);
            BigDecimal convertedFee = currencyService.convert(rawFee, CurrencyService.INR, targetCurrency, usdToInrRate);
            BigDecimal convertedTax = currencyService.convert(rawTax, CurrencyService.INR, targetCurrency, usdToInrRate);

            totalPaid = totalPaid.add(convertedAmount);
            totalFee = totalFee.add(convertedFee);
            totalTax = totalTax.add(convertedTax);
            netAmount = netAmount.add(convertedAmount.subtract(convertedFee));
            paymentCount++;
            if (p.getPaidAt() != null && (lastPaidAt == null || p.getPaidAt().isAfter(lastPaidAt))) {
                lastPaidAt = p.getPaidAt();
            }
        }

        TopPayerResponse toResponse() {
            return TopPayerResponse.builder()
                    .userId(userId)
                    .fullName(fullName)
                    .email(email)
                    .profilePictureUrl(profilePictureUrl)
                    .totalPaid(totalPaid)
                    .totalFee(totalFee)
                    .totalTax(totalTax)
                    .netAmount(netAmount)
                    .paymentCount(paymentCount)
                    .lastPaidAt(lastPaidAt)
                    .build();
        }
    }
}
