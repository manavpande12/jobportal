package com.mvp.jobxpa.common.security.ratelimit;

public record RateLimitResult(
        boolean allowed,
        int limit,
        int remaining,
        long retryAfterSeconds) {
}
