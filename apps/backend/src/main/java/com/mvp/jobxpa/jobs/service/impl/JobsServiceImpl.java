package com.mvp.jobxpa.jobs.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.common.util.SecurityUtils;
import com.mvp.jobxpa.jobpost.entity.JobPost;
import com.mvp.jobxpa.jobpost.repository.JobPostRepository;
import com.mvp.jobxpa.jobs.dto.JobResponse;
import com.mvp.jobxpa.jobs.dto.JobSearchRequest;
import com.mvp.jobxpa.jobs.mapper.JobsMapper;
import com.mvp.jobxpa.jobs.service.JobsService;
import com.mvp.jobxpa.jobs.specification.JobsSpecification;
import com.mvp.jobxpa.entitlement.enums.FeatureKey;
import com.mvp.jobxpa.entitlement.service.EntitlementService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobsServiceImpl implements JobsService {
    private final JobPostRepository jobPostRepository;
    private final JobsMapper jobsMapper;
    private final EntitlementService entitlementService;

    @Override
    public JobResponse getJobById(UUID jobPostId) {
        JobPost jobPost = jobPostRepository.findPublicDetailedById(jobPostId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));

        if (!viewerHasEarlyAccess()) {
            int earlyAccessHours = entitlementService.getEarlyAccessHours();
            LocalDateTime publishedAt = jobPost.getPublishedOn() != null
                    ? jobPost.getPublishedOn()
                    : jobPost.getCreatedAt();
            LocalDateTime cutoff = LocalDateTime.now().minusHours(earlyAccessHours);
            if (publishedAt != null && publishedAt.isAfter(cutoff)) {
                throw new ResourceNotFoundException(
                        "This job is currently in " + earlyAccessHours + "-hour early access for Featured members.");
            }
        }

        return jobsMapper.toResponse(jobPost);
    }

    @Override
    public PageResponse<JobResponse> searchJobs(JobSearchRequest request) {
        if (request == null) {
            request = new JobSearchRequest(null, null, 0, 12);
        }
        Pageable pageable = PageRequest.of(
                request.page() == null ? 0 : request.page(),
                request.size() == null ? 12 : request.size(),
                Sort.by(Sort.Order.desc("publishedOn").nullsLast(), Sort.Order.desc("createdAt")));
        String title = request.title();
        if (title != null) {
            title = title.trim();
            if (title.isEmpty()) {
                title = null;
            }
        }

        List<Long> skillIds = request.skillIds();
        if (skillIds != null && skillIds.isEmpty()) {
            skillIds = null;
        }

        LocalDateTime publishedBefore = viewerHasEarlyAccess()
                ? null
                : LocalDateTime.now().minusHours(entitlementService.getEarlyAccessHours());

        Page<JobResponse> page = jobPostRepository
                .findAll(JobsSpecification.search(title, skillIds, publishedBefore), pageable)
                .map(jobsMapper::toResponse);
        return PageResponse.of(page);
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
