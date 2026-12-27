package com.mvp.jobportal.revenue.dto;

import java.math.BigDecimal;

import lombok.Builder;

@Builder
public record RevenueTrendPoint(
        String label,
        BigDecimal gross,
        BigDecimal net,
        long count) {
}
