package com.mvp.jobxpa.common.security.ratelimit;

/**
 * Abstraction for rate-limit state storage.
 * Swap InMemoryRateLimitStore with a Redis implementation when scaling horizontally.
 */
public interface RateLimitStore {
    RateLimitResult consume(String key, RateLimitRule rule);
}
