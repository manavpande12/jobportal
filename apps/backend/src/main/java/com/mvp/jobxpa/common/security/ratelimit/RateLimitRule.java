package com.mvp.jobxpa.common.security.ratelimit;

public record RateLimitRule(
        String bucket,
        int maxRequests,
        long windowSeconds) {
}
