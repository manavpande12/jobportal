package com.mvp.jobxpa.recruiter.service.impl;

import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.recruiter.dto.RecruiterPublicProfileResponse;
import com.mvp.jobxpa.recruiter.dto.RecruiterProfileResponse;
import com.mvp.jobxpa.recruiter.dto.UpdateRecruiterProfileRequest;
import com.mvp.jobxpa.recruiter.entity.RecruiterProfile;
import com.mvp.jobxpa.recruiter.mapper.RecruiterProfileMapper;
import com.mvp.jobxpa.recruiter.repository.RecruiterProfileRepository;
import com.mvp.jobxpa.recruiter.service.RecruiterProfileService;
import com.mvp.jobxpa.user.dto.UpdateUserRequest;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.service.UserService;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.common.util.SecurityUtils;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RecruiterProfileServiceImpl implements RecruiterProfileService {
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final RecruiterProfileMapper recruiterProfileMapper;
    private final UserService userService;

    public RecruiterProfileResponse getByUserId(UUID userId) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        return recruiterProfileMapper.toResponse(recruiterProfile);
    }

    @Transactional
    @Override
    public void updateProfile(UUID userId, UpdateRecruiterProfileRequest request) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        if (request.firstName() == null && request.lastName() == null && request.designation() == null) {
            throw new IllegalArgumentException("At least one field must be provided for update");
        }

        UpdateUserRequest updateUserRequest = UpdateUserRequest.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .build();
        userService.update(userId, updateUserRequest);

        recruiterProfileMapper.patchEntity(recruiterProfile, request);
        recruiterProfileRepository.save(recruiterProfile);

    }

    @Transactional
    @Override
    public void create(User user) {
        RecruiterProfile recruiterProfile = recruiterProfileMapper.toEntity(user);
        recruiterProfileRepository.save(recruiterProfile);
    }

    @Override
    public RecruiterPublicProfileResponse getRecruiterPublicProfileById(UUID id) {
        var profile = SecurityUtils.hasAnyRole("ROLE_ADMIN")
                ? recruiterProfileRepository.findAnyUserById(id)
                : recruiterProfileRepository.findActiveUserById(id);
        RecruiterProfile recruiterProfile = profile
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        return recruiterProfileMapper.toPublicResponse(recruiterProfile);
    }

}
