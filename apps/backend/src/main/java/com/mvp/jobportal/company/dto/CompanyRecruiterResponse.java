package com.mvp.jobportal.company.dto;

import java.util.UUID;

import com.mvp.jobportal.recruiter.enums.RecruiterStatus;

import lombok.Builder;

@Builder
public record CompanyRecruiterResponse(
        UUID userId,
        String firstName,
        String lastName,
        String email,
        String designation,
        RecruiterStatus status,
        boolean companyAdmin) {
}
