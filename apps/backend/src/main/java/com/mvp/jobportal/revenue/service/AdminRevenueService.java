package com.mvp.jobportal.revenue.service;

import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.revenue.dto.RevenueOverviewResponse;
import com.mvp.jobportal.revenue.dto.TopPayerResponse;

public interface AdminRevenueService {

    RevenueOverviewResponse getOverview(String range, Integer year, String currency);

    PageResponse<TopPayerResponse> getTopPayers(int page, int size, String currency);
}
