package com.mvp.jobxpa.company.dto;

import java.util.UUID;

import com.mvp.jobxpa.recruiter.enums.RecruiterStatus;

import lombok.Builder;

@Builder
public record CompanyRecruiterResponse(
        UUID userId,
        String firstName,
        String lastName,
        String email,
        String profilePictureUrl,
        String designation,
        RecruiterStatus status,
        boolean companyAdmin) {
}
