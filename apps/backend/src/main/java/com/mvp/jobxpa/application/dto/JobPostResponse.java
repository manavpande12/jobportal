package com.mvp.jobxpa.application.dto;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.jobpost.enums.JobPostStatus;
import com.mvp.jobxpa.skill.dto.SkillResponse;

import lombok.Builder;

@Builder
public record JobPostResponse(
        UUID id,
        String title,
        String companyName,
        String companySlug,
        JobPostStatus status,
        List<SkillResponse> skills) {

}
