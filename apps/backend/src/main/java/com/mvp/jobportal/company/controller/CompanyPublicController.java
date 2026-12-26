package com.mvp.jobportal.company.controller;

import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.company.dto.CompanyPublicResponse;
import com.mvp.jobportal.company.entity.Company;
import com.mvp.jobportal.company.enums.CompanyStatus;
import com.mvp.jobportal.company.repository.CompanyRepository;
import com.mvp.jobportal.jobpost.repository.JobPostRepository;
import com.mvp.jobportal.jobs.dto.JobResponse;
import com.mvp.jobportal.jobs.mapper.JobsMapper;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/companies/public")
@Tag(name = "Company Public")
@RequiredArgsConstructor
public class CompanyPublicController {
    private final CompanyRepository companyRepository;
    private final JobPostRepository jobPostRepository;
    private final JobsMapper jobsMapper;

    @GetMapping("/{slug}")
    public ResponseEntity<ApiResponse<CompanyPublicResponse>> getPublicCompanyBySlug(@PathVariable String slug) {
        Company company = companyRepository.findBySlugAndDeletedFalse(slug)
                .filter(c -> c.getStatus() == CompanyStatus.ACTIVE)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

        CompanyPublicResponse response = CompanyPublicResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .slug(company.getSlug())
                .headline(company.getHeadline())
                .industry(company.getIndustry())
                .domain(company.getDomain())
                .companySize(company.getCompanySize())
                .foundedYear(company.getFoundedYear())
                .status(company.getStatus())
                .createdAt(company.getCreatedAt())
                .build();

        return ResponseEntity.ok(ApiResponse.success("Company fetched successfully.", response));
    }

    @GetMapping("/{slug}/jobs")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getActiveCompanyJobs(@PathVariable String slug) {
        Company company = companyRepository.findBySlugAndDeletedFalse(slug)
                .filter(c -> c.getStatus() == CompanyStatus.ACTIVE)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

        List<JobResponse> jobs = jobPostRepository.findActiveByCompanyId(company.getId())
                .stream()
                .map(jobsMapper::toResponse)
                .toList();

        return ResponseEntity.ok(ApiResponse.success("Active company jobs fetched successfully.", jobs));
    }
}
