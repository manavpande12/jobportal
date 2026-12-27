package com.mvp.jobportal.application.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.application.dto.ApplicationFilterRequest;
import com.mvp.jobportal.application.dto.ApplicationResponse;
import com.mvp.jobportal.application.entity.Application;
import com.mvp.jobportal.application.enums.ApplicationStatus;
import com.mvp.jobportal.application.mapper.ApplicationMapper;
import com.mvp.jobportal.application.repository.ApplicationRepository;
import com.mvp.jobportal.application.service.ApplicationService;
import com.mvp.jobportal.application.specification.ApplicationSpecification;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.common.exception.ConflictException;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.jobpost.entity.JobPost;
import com.mvp.jobportal.jobpost.enums.JobPostStatus;
import com.mvp.jobportal.jobpost.repository.JobPostRepository;
import com.mvp.jobportal.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobportal.jobseeker.repository.JobSeekerProfileRepository;
import com.mvp.jobportal.recruiter.entity.RecruiterProfile;
import com.mvp.jobportal.recruiter.repository.RecruiterProfileRepository;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.user.entity.User;
import com.mvp.jobportal.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ApplicationServiceImpl implements ApplicationService {
        private final JobPostRepository jobPostRepository;
        private final UserRepository userRepository;
        private final ApplicationMapper applicationMapper;
        private final ApplicationRepository applicationRepository;
        private final JobSeekerProfileRepository jobSeekerProfileRepository;
        private final RecruiterProfileRepository recruiterProfileRepository;
        private final EntitlementService entitlementService;

        @Override
        @Transactional
        public void apply(UUID jobPostId, UUID userId) {
                JobPost jobPost = jobPostRepository.findByIdAndDeletedFalseAndCreatedBy_DeletedFalse(jobPostId)
                                .orElseThrow(() -> new ResourceNotFoundException("Job post not found."));
                User user = userRepository.findActiveUserById(userId)
                                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
                if (hasApplied(jobPostId, userId)) {
                        throw new ConflictException("You already applied for this job.");
                }
                if (jobPost.getStatus() != JobPostStatus.ACTIVE) {
                        throw new ConflictException("Job post is not accepting applications.");
                }

                int earlyAccessHours = entitlementService.getEarlyAccessHours();
                LocalDateTime publishedAt = jobPost.getPublishedOn() != null
                                ? jobPost.getPublishedOn()
                                : jobPost.getCreatedAt();
                LocalDateTime cutoff = LocalDateTime.now().minusHours(earlyAccessHours);
                if (publishedAt != null && publishedAt.isAfter(cutoff)
                                && !entitlementService.hasFeature(userId, FeatureKey.EARLY_JOB_ACCESS)) {
                        throw new ConflictException(
                                        "This job is in " + earlyAccessHours + "-hour early access for Featured members. Upgrade for instant access.");
                }

                Application application = applicationMapper.toEntity(jobPost, user, ApplicationStatus.APPLIED);
                applicationRepository.save(application);
        }

        @Override
        public PageResponse<ApplicationResponse> getForJobSeeker(UUID userId, ApplicationFilterRequest request,
                        Pageable pageable) {
                Specification<Application> specification = Specification
                                .where(ApplicationSpecification.byJobSeeker(userId))
                                .and(ApplicationSpecification.activeRelations());

                if (request.search() != null && !request.search().isBlank()) {
                        specification = specification.and(ApplicationSpecification.search(request.search()));
                }

                if (request.status() != null) {
                        specification = specification.and(ApplicationSpecification.status(request.status()));
                }

                if (request.minSkillMatch() != null && request.minSkillMatch() > 0) {
                        specification = specification
                                        .and(ApplicationSpecification.minSkillMatch(request.minSkillMatch()));
                }

                if (Boolean.TRUE.equals(request.featuredOnly())) {
                        specification = specification.and(ApplicationSpecification.featuredOnly());
                }

                if (request.appliedWithinDays() != null && request.appliedWithinDays() > 0) {
                        LocalDateTime since = LocalDateTime.now().minusDays(request.appliedWithinDays());
                        specification = specification.and(ApplicationSpecification.appliedSince(since));
                }

                Page<ApplicationResponse> page = mapApplications(
                                applicationRepository.findAll(specification, pageable));
                return PageResponse.of(page);
        }

        @Override
        public PageResponse<ApplicationResponse> getForJob(UUID jobPostId, Pageable pageable) {
                Page<ApplicationResponse> page = mapApplications(
                                applicationRepository.findByJobPostIdWithRelations(jobPostId, pageable));
                return PageResponse.of(page);
        }

        @Override
        @Transactional
        public void updateStatus(UUID applicationId, ApplicationStatus status) {
                Application application = applicationRepository.findById(applicationId)
                                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
                application.setStatus(status);
                applicationRepository.save(application);
        }

        @Override
        public boolean hasApplied(UUID jobPostId, UUID userId) {
                return applicationRepository.existsByJobPostIdAndUserId(jobPostId, userId);
        }

        @Override
        public Map<ApplicationStatus, Long> getJobSeekerApplicationStatusCount(UUID userId) {
                return applicationRepository.countByStatus(userId)
                                .stream()
                                .collect(Collectors.toMap(row -> (ApplicationStatus) row[0], row -> (Long) row[1]));
        }

        @Override
        public Map<ApplicationStatus, Long> getRecruiterApplicationStatusCount(UUID userId) {
                RecruiterProfile rp = recruiterProfileRepository.findActiveUserById(userId)
                                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
                if (rp.getCompany() == null) {
                        return Map.of();
                }
                UUID companyId = rp.getCompany().getId();
                List<Object[]> rows = isCompanyAdmin(rp)
                                ? applicationRepository.countByStatusForCompany(companyId)
                                : applicationRepository.countByStatusForRecruiter(userId, companyId);
                return rows.stream()
                                .collect(Collectors.toMap(row -> (ApplicationStatus) row[0], row -> (Long) row[1]));
        }

        @Override
        public PageResponse<ApplicationResponse> getForRecruiter(UUID userId, ApplicationFilterRequest request,
                        Pageable pageable) {
                RecruiterProfile rp = recruiterProfileRepository.findActiveUserById(userId)
                                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
                if (rp.getCompany() == null) {
                        return PageResponse.of(Page.empty(pageable));
                }
                UUID companyId = rp.getCompany().getId();

                Specification<Application> scopeSpec = isCompanyAdmin(rp)
                                ? ApplicationSpecification.byCompany(companyId)
                                : ApplicationSpecification.byRecruiter(userId, companyId);

                Specification<Application> specification = Specification
                                .where(scopeSpec)
                                .and(ApplicationSpecification.activeRelations());

                if (request.search() != null && !request.search().isBlank()) {
                        specification = specification.and(ApplicationSpecification.search(request.search()));
                }

                if (request.status() != null) {
                        specification = specification.and(ApplicationSpecification.status(request.status()));
                }

                if (request.minSkillMatch() != null && request.minSkillMatch() > 0) {
                        specification = specification
                                        .and(ApplicationSpecification.minSkillMatch(request.minSkillMatch()));
                }

                if (Boolean.TRUE.equals(request.featuredOnly())) {
                        specification = specification.and(ApplicationSpecification.featuredOnly());
                }

                if (request.appliedWithinDays() != null && request.appliedWithinDays() > 0) {
                        LocalDateTime since = LocalDateTime.now().minusDays(request.appliedWithinDays());
                        specification = specification.and(ApplicationSpecification.appliedSince(since));
                }

                Page<ApplicationResponse> page = mapApplications(
                                applicationRepository.findAll(specification, pageable));
                return PageResponse.of(page);
        }

        private boolean isCompanyAdmin(RecruiterProfile rp) {
                return rp.getCompany() != null
                                && rp.getCompany().getCreatedBy() != null
                                && rp.getCompany().getCreatedBy().getId().equals(rp.getUser().getId());
        }

        private Page<ApplicationResponse> mapApplications(Page<Application> applications) {

                List<UUID> userIds = applications.getContent()
                                .stream()
                                .map(application -> application.getUser().getId())
                                .distinct()
                                .toList();

                Map<UUID, JobSeekerProfile> profiles = userIds.isEmpty()
                                ? Map.of()
                                : jobSeekerProfileRepository.findAllByUser_IdInAndUser_DeletedFalse(userIds)
                                                .stream()
                                                .collect(Collectors.toMap(
                                                                profile -> profile.getUser().getId(),
                                                                Function.identity()));

                Set<UUID> featuredUserIds = entitlementService.findUserIdsWithFeature(
                                userIds, FeatureKey.FEATURED_BADGE);
                Set<UUID> highlightedUserIds = entitlementService.findUserIdsWithFeature(
                                userIds, FeatureKey.HIGHLIGHTED_PROFILE);

                return applications.map(application -> applicationMapper.toResponse(
                                application, profiles, featuredUserIds, highlightedUserIds));
        }

}
