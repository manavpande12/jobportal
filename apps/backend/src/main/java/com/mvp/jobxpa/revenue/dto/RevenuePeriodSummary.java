package com.mvp.jobxpa.revenue.dto;

import java.math.BigDecimal;

import lombok.Builder;

@Builder
public record RevenuePeriodSummary(
        BigDecimal gross,
        BigDecimal fee,
        BigDecimal tax,
        BigDecimal net,
        long count) {
}
