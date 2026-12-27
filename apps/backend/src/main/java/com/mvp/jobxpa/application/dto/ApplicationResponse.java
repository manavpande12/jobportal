package com.mvp.jobxpa.application.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.application.enums.ApplicationStatus;

import lombok.Builder;

@Builder
public record ApplicationResponse(
                UUID id,
                JobPostResponse jobPost,
                JobSeekerResponse jobseeker,
                ApplicationStatus status,
                LocalDateTime appliedAt,
                int matchedSkillsCount,
                int totalRequiredSkills,
                int skillMatchPercentage) {
}
