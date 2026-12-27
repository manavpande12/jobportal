package com.mvp.jobxpa.company.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobxpa.common.dto.ApiResponse;
import com.mvp.jobxpa.company.dto.CompanyPublicResponse;
import com.mvp.jobxpa.company.service.CompanyPublicService;
import com.mvp.jobxpa.jobs.dto.JobResponse;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/companies/public")
@Tag(name = "Company Public")
@RequiredArgsConstructor
public class CompanyPublicController {

    private final CompanyPublicService companyPublicService;

    @GetMapping("/{slug}")
    public ResponseEntity<ApiResponse<CompanyPublicResponse>> getPublicCompanyBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(
                ApiResponse.success("Company fetched successfully.", companyPublicService.getPublicCompanyBySlug(slug)));
    }

    @GetMapping("/{slug}/jobs")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getActiveCompanyJobs(@PathVariable String slug) {
        return ResponseEntity.ok(
                ApiResponse.success("Active company jobs fetched successfully.", companyPublicService.getActiveCompanyJobs(slug)));
    }
}
