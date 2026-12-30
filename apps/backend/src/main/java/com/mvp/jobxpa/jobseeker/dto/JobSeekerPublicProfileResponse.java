package com.mvp.jobxpa.jobseeker.dto;

import java.util.List;
import java.util.UUID;
import com.mvp.jobxpa.skill.dto.SkillResponse;
import lombok.Builder;

@Builder
public record JobSeekerPublicProfileResponse(
        UUID id,
        String email,
        String profilePictureUrl,
        String firstName,
        String lastName,
        String resumeUrl,
        String headline,
        List<SkillResponse> skills,
        boolean featured) {

}
