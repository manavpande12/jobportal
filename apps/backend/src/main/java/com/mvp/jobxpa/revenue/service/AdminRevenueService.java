package com.mvp.jobxpa.revenue.service;

import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.revenue.dto.RevenueOverviewResponse;
import com.mvp.jobxpa.revenue.dto.TopPayerResponse;

public interface AdminRevenueService {

    RevenueOverviewResponse getOverview(String range, Integer year, String currency);

    PageResponse<TopPayerResponse> getTopPayers(int page, int size, String currency);
}
