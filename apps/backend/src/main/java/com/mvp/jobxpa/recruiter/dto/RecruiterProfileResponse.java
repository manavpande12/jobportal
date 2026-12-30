package com.mvp.jobxpa.recruiter.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.recruiter.enums.RecruiterStatus;

import lombok.Builder;

@Builder
public record RecruiterProfileResponse(
                UUID userId,
                UUID companyId,
                String email,
                String profilePictureUrl,
                String firstName,
                String lastName,
                LocalDateTime createdAt,
                LocalDateTime updatedAt,
                String designation,
                RecruiterStatus status,
                boolean companyAdmin) {

}