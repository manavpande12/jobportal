package com.mvp.jobxpa.jobseeker.mapper;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

import com.mvp.jobxpa.common.util.PatchUtils;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerPublicProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.UpdateJobSeekerProfileRequest;
import com.mvp.jobxpa.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobxpa.skill.entity.Skill;
import com.mvp.jobxpa.skill.mapper.SkillMapper;
import com.mvp.jobxpa.skill.service.SkillService;
import com.mvp.jobxpa.user.entity.User;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JobSeekerProfileMapper {
    private final SkillMapper skillMapper;
    private final SkillService skillService;

    public JobSeekerProfileResponse toResponse(JobSeekerProfile jobSeekerProfile, boolean featured) {
        return JobSeekerProfileResponse.builder()
                .email(jobSeekerProfile.getUser().getEmail())
                .profilePictureUrl(jobSeekerProfile.getUser().getProfilePictureUrl())
                .firstName(jobSeekerProfile.getUser().getFirstName())
                .lastName(jobSeekerProfile.getUser().getLastName())
                .createdAt(jobSeekerProfile.getUser().getCreatedAt())
                .updatedAt(jobSeekerProfile.getUpdatedAt())
                .resumeUrl(jobSeekerProfile.getResumeUrl())
                .headline(jobSeekerProfile.getHeadline())
                .skills(skillMapper.toResponseList(jobSeekerProfile.getSkills()))
                .featured(featured)
                .build();
    }

    public JobSeekerPublicProfileResponse toPublicResponse(JobSeekerProfile jobSeekerProfile, boolean featured) {
        return JobSeekerPublicProfileResponse.builder()
                .email(jobSeekerProfile.getUser().getEmail())
                .profilePictureUrl(jobSeekerProfile.getUser().getProfilePictureUrl())
                .firstName(jobSeekerProfile.getUser().getFirstName())
                .lastName(jobSeekerProfile.getUser().getLastName())
                .resumeUrl(jobSeekerProfile.getResumeUrl())
                .headline(jobSeekerProfile.getHeadline())
                .skills(skillMapper.toResponseList(jobSeekerProfile.getSkills()))
                .featured(featured)
                .build();
    }

    public JobSeekerProfile toEntity(User user) {
        return JobSeekerProfile.builder()
                .user(user)
                .build();
    }

    public void patchEntity(JobSeekerProfile jobSeekerProfile, UpdateJobSeekerProfileRequest request) {
        PatchUtils.setIfNotNull(jobSeekerProfile::setResumeUrl, request.resumeUrl());
        PatchUtils.setIfNotNull(jobSeekerProfile::setHeadline, request.headline());
        if (request.skills() != null) {
            Set<Skill> skills = new HashSet<>(skillService.getValidatedSkills(request.skills()));
            jobSeekerProfile.setSkills(skills);
        }
    }
}
