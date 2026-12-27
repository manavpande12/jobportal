package com.mvp.jobportal.company.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.common.util.SecurityUtils;
import com.mvp.jobportal.company.dto.CompanyPublicResponse;
import com.mvp.jobportal.company.entity.Company;
import com.mvp.jobportal.company.enums.CompanyStatus;
import com.mvp.jobportal.company.repository.CompanyRepository;
import com.mvp.jobportal.company.service.CompanyPublicService;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.jobpost.repository.JobPostRepository;
import com.mvp.jobportal.jobs.dto.JobResponse;
import com.mvp.jobportal.jobs.mapper.JobsMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyPublicServiceImpl implements CompanyPublicService {

    private static final int MAX_COMPANY_PUBLIC_JOBS = 5;

    private final CompanyRepository companyRepository;
    private final JobPostRepository jobPostRepository;
    private final JobsMapper jobsMapper;
    private final EntitlementService entitlementService;

    @Override
    public CompanyPublicResponse getPublicCompanyBySlug(String slug) {
        Company company = findActiveCompany(slug);
        return CompanyPublicResponse.builder()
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
    }

    @Override
    public List<JobResponse> getActiveCompanyJobs(String slug) {
        Company company = findActiveCompany(slug);
        PageRequest topFive = PageRequest.of(0, MAX_COMPANY_PUBLIC_JOBS);

        var posts = viewerHasEarlyAccess()
                ? jobPostRepository.findTopActiveByCompanyId(company.getId(), topFive)
                : jobPostRepository.findTopActiveByCompanyIdPublishedBefore(
                        company.getId(),
                        LocalDateTime.now().minusHours(entitlementService.getEarlyAccessHours()),
                        topFive);

        return posts.stream()
                .map(jobsMapper::toResponse)
                .toList();
    }

    private Company findActiveCompany(String slug) {
        return companyRepository.findBySlugAndDeletedFalse(slug)
                .filter(c -> c.getStatus() == CompanyStatus.ACTIVE)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));
    }

    private boolean viewerHasEarlyAccess() {
        if (SecurityUtils.hasAnyRole("ROLE_RECRUITER", "ROLE_ADMIN")) {
            return true;
        }
        return SecurityUtils.getOptionalAuthenticatedUserId()
                .map(userId -> entitlementService.hasFeature(userId, FeatureKey.EARLY_JOB_ACCESS))
                .orElse(false);
    }
}
