package com.mvp.jobxpa.jobseeker.service.impl;

import java.util.UUID;
import org.springframework.stereotype.Service;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerPublicProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.UpdateJobSeekerProfileRequest;
import com.mvp.jobxpa.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobxpa.jobseeker.mapper.JobSeekerProfileMapper;
import com.mvp.jobxpa.jobseeker.repository.JobSeekerProfileRepository;
import com.mvp.jobxpa.jobseeker.service.JobSeekerProfileService;
import com.mvp.jobxpa.entitlement.enums.FeatureKey;
import com.mvp.jobxpa.entitlement.service.EntitlementService;
import com.mvp.jobxpa.user.dto.UpdateUserRequest;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.service.UserService;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobSeekerProfileImpl implements JobSeekerProfileService {
    private final JobSeekerProfileRepository jobSeekerProfileRepository;
    private final JobSeekerProfileMapper jobSeekerProfileMapper;
    private final UserService userService;
    private final EntitlementService entitlementService;

    public JobSeekerProfileResponse getByUserId(UUID userId) {
        JobSeekerProfile jobSeekerProfile = jobSeekerProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        boolean featured = entitlementService.hasFeature(userId, FeatureKey.FEATURED_BADGE);
        return jobSeekerProfileMapper.toResponse(jobSeekerProfile, featured);
    }

    @Transactional
    public void update(UUID userId, UpdateJobSeekerProfileRequest request) {

        JobSeekerProfile jobSeekerProfile = jobSeekerProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        if (request.firstName() == null && request.lastName() == null &&
                request.resumeUrl() == null &&
                request.headline() == null &&
                request.skills() == null) {
            throw new IllegalArgumentException("At least one field must be provided for update");
        }

        UpdateUserRequest updateUserRequest = UpdateUserRequest.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .build();
        userService.update(userId, updateUserRequest);

        jobSeekerProfileMapper.patchEntity(jobSeekerProfile, request);
        jobSeekerProfileRepository.save(jobSeekerProfile);

    }

    @Override
    @Transactional
    public void create(User user) {
        JobSeekerProfile jobSeekerProfile = jobSeekerProfileMapper.toEntity(user);
        jobSeekerProfileRepository.save(jobSeekerProfile);
    }

    @Override
    public JobSeekerPublicProfileResponse getJobSeekerPublicProfileById(UUID id) {
        JobSeekerProfile jobSeekerProfile = jobSeekerProfileRepository.findActiveUserById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        boolean featured = entitlementService.hasFeature(id, FeatureKey.FEATURED_BADGE);
        return jobSeekerProfileMapper.toPublicResponse(jobSeekerProfile, featured);
    }

}
