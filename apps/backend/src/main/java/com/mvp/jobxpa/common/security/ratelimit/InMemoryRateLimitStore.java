package com.mvp.jobxpa.common.security.ratelimit;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

import org.springframework.stereotype.Component;

@Component
public class InMemoryRateLimitStore implements RateLimitStore {

    private static final int MAX_TRACKED_KEYS = 20_000;
    private static final int CLEANUP_INTERVAL = 500;
    private static final long MAX_WINDOW_MILLIS = 15 * 60 * 1000L;

    private final ConcurrentHashMap<String, WindowCounter> counters = new ConcurrentHashMap<>();
    private final AtomicInteger tick = new AtomicInteger(0);

    @Override
    public RateLimitResult consume(String key, RateLimitRule rule) {
        long nowMillis = System.currentTimeMillis();
        if (tick.incrementAndGet() % CLEANUP_INTERVAL == 0 || counters.size() > MAX_TRACKED_KEYS) {
            cleanupExpired(nowMillis);
        }

        long windowMillis = rule.windowSeconds() * 1000L;
        WindowCounter counter = counters.compute(key, (k, existing) -> {
            if (existing == null || nowMillis - existing.windowStartMillis >= windowMillis) {
                return new WindowCounter(nowMillis, 1);
            }
            existing.count++;
            return existing;
        });

        int remaining = Math.max(0, rule.maxRequests() - counter.count);
        long retryAfterSeconds = Math.max(
                1L,
                (windowMillis - (nowMillis - counter.windowStartMillis) + 999L) / 1000L);
        boolean allowed = counter.count <= rule.maxRequests();

        return new RateLimitResult(allowed, rule.maxRequests(), remaining, retryAfterSeconds);
    }

    private void cleanupExpired(long nowMillis) {
        for (Map.Entry<String, WindowCounter> entry : counters.entrySet()) {
            if (nowMillis - entry.getValue().windowStartMillis >= MAX_WINDOW_MILLIS) {
                counters.remove(entry.getKey());
            }
        }
    }

    private static final class WindowCounter {
        final long windowStartMillis;
        int count;

        WindowCounter(long windowStartMillis, int count) {
            this.windowStartMillis = windowStartMillis;
            this.count = count;
        }
    }
}
