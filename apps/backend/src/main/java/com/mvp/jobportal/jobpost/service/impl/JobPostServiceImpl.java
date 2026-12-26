package com.mvp.jobportal.jobpost.service.impl;

import com.mvp.jobportal.common.dto.SortDirection;
import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.company.enums.CompanyStatus;
import com.mvp.jobportal.jobpost.dto.CreateJobPostRequest;
import com.mvp.jobportal.jobpost.dto.JobPostFilterRequest;
import com.mvp.jobportal.jobpost.dto.JobPostResponse;
import com.mvp.jobportal.jobpost.dto.UpdateJobPostRequest;
import com.mvp.jobportal.jobpost.entity.JobPost;
import com.mvp.jobportal.jobpost.enums.JobPostStatus;
import com.mvp.jobportal.jobpost.mapper.JobPostMapper;
import com.mvp.jobportal.jobpost.repository.JobPostRepository;
import com.mvp.jobportal.jobpost.service.JobPostService;
import com.mvp.jobportal.recruiter.entity.RecruiterProfile;
import com.mvp.jobportal.recruiter.enums.RecruiterStatus;
import com.mvp.jobportal.recruiter.repository.RecruiterProfileRepository;
import com.mvp.jobportal.skill.entity.Skill;
import com.mvp.jobportal.skill.service.SkillService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.jsoup.Jsoup;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class JobPostServiceImpl implements JobPostService {
    private final JobPostRepository jobPostRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final SkillService skillService;
    private final JobPostMapper jobPostMapper;

    @Transactional
    @Override
    public void createJobPost(UUID userId, CreateJobPostRequest request) {
        RecruiterProfile recruiterProfile = getActiveRecruiter(userId);
        validateCanPostJobs(recruiterProfile);

        String plainText = Jsoup.parse(request.description()).text().trim();
        if (plainText.length() < 100 || plainText.length() > 3000) {
            throw new BadRequestException("Description must be between 100 and 3000 characters");
        }

        Set<Skill> skills = skillService.getValidatedSkills(request.skillIds());
        JobPost jobPost = jobPostMapper.toEntity(request, recruiterProfile.getUser(), recruiterProfile.getCompany(),
                skills);
        jobPost.setStatus(JobPostStatus.DRAFT);
        jobPost.setDraftedOn(LocalDateTime.now());
        jobPostRepository.save(jobPost);
    }

    @Transactional
    @Override
    public void updateJobPost(UUID userId, UUID jobPostId, UpdateJobPostRequest request) {
        JobPost jobPost = findAccessibleJobPost(jobPostId, userId);
        Set<Skill> skills = null;
        if (request.skillIds() != null) {
            skills = skillService.getValidatedSkills(request.skillIds());
        }
        jobPostMapper.patchEntity(jobPost, request, skills);
        jobPostRepository.save(jobPost);
    }

    @Transactional
    @Override
    public void deleteJobPost(UUID userId, UUID jobPostId) {
        JobPost jobPost = findAccessibleJobPost(jobPostId, userId);
        jobPostRepository.delete(jobPost);
    }

    @Transactional
    @Override
    public void closeJobPost(UUID userId, UUID jobPostId) {
        JobPost jobPost = findAccessibleJobPost(jobPostId, userId);
        jobPost.setStatus(JobPostStatus.CLOSED);
        jobPost.setClosedOn(LocalDateTime.now());
        jobPostRepository.save(jobPost);
    }

    @Transactional
    @Override
    public void activeJobPost(UUID userId, UUID jobPostId) {
        RecruiterProfile recruiterProfile = getActiveRecruiter(userId);
        validateCanPostJobs(recruiterProfile);

        JobPost jobPost = findAccessibleJobPost(jobPostId, recruiterProfile);
        jobPost.setStatus(JobPostStatus.ACTIVE);
        jobPost.setPublishedOn(LocalDateTime.now());
        jobPostRepository.save(jobPost);
    }

    @Transactional
    @Override
    public void draftJobPost(UUID userId, UUID jobPostId) {
        JobPost jobPost = findAccessibleJobPost(jobPostId, userId);
        jobPost.setStatus(JobPostStatus.DRAFT);
        jobPost.setDraftedOn(LocalDateTime.now());
        jobPostRepository.save(jobPost);
    }

    @Override
    public JobPostResponse getJobPostById(UUID userId, UUID jobPostId) {
        JobPost jobPost = findAccessibleJobPost(jobPostId, userId);
        return jobPostMapper.toResponse(jobPost);
    }

    @Override
    public Page<JobPostResponse> getJobPosts(UUID userId, JobPostFilterRequest request) {
        RecruiterProfile recruiterProfile = getActiveRecruiter(userId);
        Sort sort = Sort.by(request.direction() == SortDirection.ASC
                ? Sort.Direction.ASC
                : Sort.Direction.DESC,
                request.sortBy());

        Pageable pageable = PageRequest.of(request.page(), request.size(), sort);

        if (recruiterProfile.getCompany() == null) {
            return Page.empty(pageable);
        }

        UUID companyId = recruiterProfile.getCompany().getId();
        Page<JobPost> posts;
        String search = request.search() != null ? request.search().trim() : null;
        if (isCompanyAdmin(recruiterProfile)) {
            String recruiterName = request.recruiterName() != null ? request.recruiterName().trim() : null;
            posts = jobPostRepository.findByCompanyWithFilters(
                    companyId,
                    request.status(),
                    search,
                    recruiterName,
                    pageable);
        } else {
            posts = jobPostRepository.findByCreatedByAndCompanyWithFilters(
                    userId,
                    companyId,
                    request.status(),
                    search,
                    pageable);
        }

        return posts.map(jobPostMapper::toResponse);
    }

    private RecruiterProfile getActiveRecruiter(UUID userId) {
        return recruiterProfileRepository
                .findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
    }

    private boolean isCompanyAdmin(RecruiterProfile rp) {
        return rp.getCompany() != null
                && rp.getCompany().getCreatedBy() != null
                && rp.getCompany().getCreatedBy().getId().equals(rp.getUser().getId());
    }

    private JobPost findAccessibleJobPost(UUID jobPostId, UUID userId) {
        return findAccessibleJobPost(jobPostId, getActiveRecruiter(userId));
    }

    private JobPost findAccessibleJobPost(UUID jobPostId, RecruiterProfile rp) {
        if (rp.getCompany() == null) {
            throw new ResourceNotFoundException("Job post not found.");
        }
        UUID companyId = rp.getCompany().getId();
        if (isCompanyAdmin(rp)) {
            return jobPostRepository.findDetailedByJobPostIdAndCompanyId(jobPostId, companyId)
                    .orElseThrow(() -> new ResourceNotFoundException("Job post not found."));
        }
        return jobPostRepository
                .findOwnedDetailedByJobPostIdAndUserIdAndCompanyId(jobPostId, rp.getUser().getId(), companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Job post not found."));
    }

    private void validateCanPostJobs(RecruiterProfile recruiterProfile) {
        if (recruiterProfile.getCompany() == null) {
            throw new BadRequestException("First add or join a company before posting a job.");
        }
        if (recruiterProfile.getStatus() == RecruiterStatus.ON_HOLD) {
            throw new BadRequestException(
                    "Your recruiter status is on hold. Your company admin must approve you before you can post jobs.");
        }
        if (recruiterProfile.getCompany().getStatus() != CompanyStatus.ACTIVE) {
            throw new BadRequestException(
                    "Your company is not active yet. Please wait for platform admin verification.");
        }
    }

}
