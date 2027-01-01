package com.mvp.jobxpa.company.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.common.util.SecurityUtils;
import com.mvp.jobxpa.company.dto.CompanyPublicResponse;
import com.mvp.jobxpa.company.entity.Company;
import com.mvp.jobxpa.company.enums.CompanyStatus;
import com.mvp.jobxpa.company.repository.CompanyRepository;
import com.mvp.jobxpa.company.service.CompanyPublicService;
import com.mvp.jobxpa.entitlement.enums.FeatureKey;
import com.mvp.jobxpa.entitlement.service.EntitlementService;
import com.mvp.jobxpa.jobpost.repository.JobPostRepository;
import com.mvp.jobxpa.jobs.dto.JobResponse;
import com.mvp.jobxpa.jobs.mapper.JobsMapper;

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
        if (SecurityUtils.hasAnyRole("ROLE_ADMIN")) {
            return companyRepository.findBySlug(slug)
                    .orElseThrow(() -> new ResourceNotFoundException("Company not found."));
        }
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
