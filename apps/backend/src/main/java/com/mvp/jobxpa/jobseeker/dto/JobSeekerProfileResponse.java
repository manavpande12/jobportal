package com.mvp.jobxpa.jobseeker.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.mvp.jobxpa.skill.dto.SkillResponse;

import lombok.Builder;

@Builder
public record JobSeekerProfileResponse(
        String email,
        String profilePictureUrl,
        String firstName,
        String lastName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        String resumeUrl,
        String headline,
        List<SkillResponse> skills,
        boolean featured) {
}
