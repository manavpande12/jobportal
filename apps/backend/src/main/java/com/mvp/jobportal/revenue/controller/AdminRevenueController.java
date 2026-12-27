package com.mvp.jobportal.revenue.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.revenue.dto.RevenueOverviewResponse;
import com.mvp.jobportal.revenue.dto.TopPayerResponse;
import com.mvp.jobportal.revenue.service.AdminRevenueService;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@Tag(name = "Admin Revenue Services")
@RestController
@RequestMapping("/api/admins/revenue")
@RequiredArgsConstructor
public class AdminRevenueController {

    private final AdminRevenueService adminRevenueService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<RevenueOverviewResponse>> getOverview(
            @RequestParam(defaultValue = "month") String range,
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "INR") String currency) {
        return ResponseEntity.ok(ApiResponse.success(
                "Revenue overview fetched successfully.",
                adminRevenueService.getOverview(range, year, currency)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/top-payers")
    public ResponseEntity<ApiResponse<PageResponse<TopPayerResponse>>> getTopPayers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "INR") String currency) {
        return ResponseEntity.ok(ApiResponse.success(
                "Top payers fetched successfully.",
                adminRevenueService.getTopPayers(page, size, currency)));
    }
}
