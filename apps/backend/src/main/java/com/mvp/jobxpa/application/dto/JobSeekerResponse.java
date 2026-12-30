package com.mvp.jobxpa.application.dto;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.skill.dto.SkillResponse;

import lombok.Builder;

@Builder
public record JobSeekerResponse(
                UUID id,
                String firstName,
                String lastName,
                String headline,
                List<SkillResponse> skills,
                String email,
                String profilePictureUrl,
                boolean featured,
                boolean highlighted) {
}