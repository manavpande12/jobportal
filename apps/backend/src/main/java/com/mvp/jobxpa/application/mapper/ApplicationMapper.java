package com.mvp.jobxpa.application.mapper;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Component;

import com.mvp.jobxpa.application.dto.ApplicationResponse;
import com.mvp.jobxpa.application.dto.JobPostResponse;
import com.mvp.jobxpa.application.dto.JobSeekerResponse;
import com.mvp.jobxpa.application.entity.Application;
import com.mvp.jobxpa.application.enums.ApplicationStatus;
import com.mvp.jobxpa.jobpost.entity.JobPost;
import com.mvp.jobxpa.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobxpa.skill.entity.Skill;
import com.mvp.jobxpa.skill.mapper.SkillMapper;
import com.mvp.jobxpa.user.entity.User;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class ApplicationMapper {
    private final SkillMapper skillMapper;

    public Application toEntity(JobPost jobPost, User user, ApplicationStatus applicationStatus) {
        return Application.builder()
                .appliedAt(LocalDateTime.now())
                .jobPost(jobPost)
                .user(user)
                .status(applicationStatus)
                .build();
    }

    public ApplicationResponse toResponse(Application application, Map<UUID, JobSeekerProfile> profiles,
            Set<UUID> featuredUserIds, Set<UUID> highlightedUserIds) {
        User user = application.getUser();
        JobPost jobPost = application.getJobPost();
        JobSeekerProfile profile = profiles.get(user.getId());
        boolean featured = featuredUserIds != null && featuredUserIds.contains(user.getId());
        boolean highlighted = highlightedUserIds != null && highlightedUserIds.contains(user.getId());

        Set<Skill> requiredSkills = jobPost.getSkills() != null ? jobPost.getSkills() : Set.of();
        Set<Long> candidateSkillIds = profile != null && profile.getSkills() != null
                ? profile.getSkills().stream().map(Skill::getId).collect(Collectors.toSet())
                : Set.of();

        int totalRequired = requiredSkills.size();
        int matchedCount = (int) requiredSkills.stream()
                .filter(skill -> candidateSkillIds.contains(skill.getId()))
                .count();
        int matchPercent = totalRequired > 0
                ? (int) Math.round((matchedCount * 100.0) / totalRequired)
                : 0;

        return ApplicationResponse.builder()
                .id(application.getId())
                .jobPost(toResponse(jobPost))
                .jobseeker(toResponse(user, profile, featured, highlighted))
                .appliedAt(application.getAppliedAt())
                .status(application.getStatus())
                .matchedSkillsCount(matchedCount)
                .totalRequiredSkills(totalRequired)
                .skillMatchPercentage(matchPercent)
                .build();
    }

    private JobPostResponse toResponse(JobPost jobPost) {
        return JobPostResponse.builder()
                .id(jobPost.getId())
                .title(jobPost.getTitle())
                .status(jobPost.getStatus())
                .companyName(jobPost.getCompany().getName())
                .companySlug(jobPost.getCompany().getSlug())
                .skills(skillMapper.toResponseList(jobPost.getSkills()))
                .build();
    }

    private JobSeekerResponse toResponse(User user, JobSeekerProfile profile, boolean featured, boolean highlighted) {
        return JobSeekerResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .profilePictureUrl(user.getProfilePictureUrl())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .headline(profile != null ? profile.getHeadline() : null)
                .skills(skillMapper.toResponseList(profile != null ? profile.getSkills() : null))
                .featured(featured)
                .highlighted(highlighted)
                .build();
    }

}
