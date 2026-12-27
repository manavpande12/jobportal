package com.mvp.jobxpa.company.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.company.enums.CompanyStatus;

import lombok.Builder;

@Builder
public record CompanyPublicResponse(
        UUID id,
        String name,
        String slug,
        String headline,
        String industry,
        String domain,
        Integer companySize,
        Integer foundedYear,
        CompanyStatus status,
        LocalDateTime createdAt) {
}
