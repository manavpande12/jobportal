package com.mvp.jobportal.revenue.dto;

import java.math.BigDecimal;
import java.util.List;

import lombok.Builder;

@Builder
public record RevenueOverviewResponse(
        String range,
        int year,
        String currency,
        BigDecimal usdToInrRate,
        RevenuePeriodSummary today,
        RevenuePeriodSummary last7Days,
        RevenuePeriodSummary thisMonth,
        RevenuePeriodSummary thisYear,
        List<RevenueTrendPoint> trend) {
}
