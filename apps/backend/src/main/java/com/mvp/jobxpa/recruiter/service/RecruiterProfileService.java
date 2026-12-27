package com.mvp.jobxpa.recruiter.service;

import java.util.UUID;

import com.mvp.jobxpa.recruiter.dto.RecruiterProfileResponse;
import com.mvp.jobxpa.recruiter.dto.RecruiterPublicProfileResponse;
import com.mvp.jobxpa.recruiter.dto.UpdateRecruiterProfileRequest;
import com.mvp.jobxpa.user.entity.User;

public interface RecruiterProfileService {

    RecruiterProfileResponse getByUserId(UUID userId);

    RecruiterPublicProfileResponse getRecruiterPublicProfileById(UUID id);

    void updateProfile(UUID userId, UpdateRecruiterProfileRequest request);

    void create(User user);
}
