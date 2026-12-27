package com.mvp.jobxpa.jobseeker.controller;

import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobxpa.jobseeker.dto.JobSeekerProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerPublicProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.UpdateJobSeekerProfileRequest;
import com.mvp.jobxpa.jobseeker.service.JobSeekerProfileService;
import com.mvp.jobxpa.common.dto.ApiResponse;
import com.mvp.jobxpa.common.util.SecurityUtils;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@Tag(name = "Job Seeker Profile")
@RequestMapping("/api/job-seeker-profiles")
@RequiredArgsConstructor
public class JobSeekerProfileController {

    private final JobSeekerProfileService jobSeekerProfileService;

    @PreAuthorize("hasRole('JOB_SEEKER')")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<JobSeekerProfileResponse>> getProfile() {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        JobSeekerProfileResponse profile = jobSeekerProfileService.getByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Profile Fetched Successfully.", profile));

    }

    @PreAuthorize("hasRole('JOB_SEEKER')")
    @PatchMapping("/me")
    public ResponseEntity<ApiResponse<Void>> updateProfile(
            @Valid @RequestBody UpdateJobSeekerProfileRequest request) {

        UUID userId = SecurityUtils.getAuthenticatedUserId();
        jobSeekerProfileService.update(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Profile Update Successfully.", null));
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<ApiResponse<JobSeekerPublicProfileResponse>> getJobSeekerPublicProfileById(
            @PathVariable UUID id) {
        JobSeekerPublicProfileResponse res = jobSeekerProfileService.getJobSeekerPublicProfileById(id);
        return ResponseEntity.ok(ApiResponse.success("Public Profile Fetched Successfully.", res));

    }

}
