package com.mvp.jobportal.admin.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobportal.company.enums.CompanyStatus;

import lombok.Builder;

@Builder
public record CompanyInfoResponse(
        UUID id,
        String name,
        String slug,
        String headline,
        String industry,
        String domain,
        Integer companySize,
        Integer foundedYear,
        CompanyStatus status,
        long recruiterCount,
        boolean deleted,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
