package com.mvp.jobportal.revenue.dto;

import java.util.List;

import lombok.Builder;

@Builder
public record RevenueOverviewResponse(
        String range,
        int year,
        RevenuePeriodSummary today,
        RevenuePeriodSummary last7Days,
        RevenuePeriodSummary thisMonth,
        RevenuePeriodSummary thisYear,
        List<RevenueTrendPoint> trend) {
}
