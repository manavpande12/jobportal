package com.mvp.jobportal.jobs.mapper;

import java.time.LocalDateTime;

import org.springframework.stereotype.Component;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.jobpost.entity.JobPost;
import com.mvp.jobportal.jobs.dto.JobResponse;
import com.mvp.jobportal.skill.mapper.SkillMapper;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JobsMapper {
        private final SkillMapper skillMapper;
        private final EntitlementService entitlementService;

        public JobResponse toResponse(JobPost jobPost) {
                LocalDateTime publishedAt = jobPost.getPublishedOn() != null
                                ? jobPost.getPublishedOn()
                                : jobPost.getCreatedAt();
                boolean earlyAccess = publishedAt != null
                                && publishedAt.isAfter(LocalDateTime.now().minusHours(entitlementService.getEarlyAccessHours()));

                return JobResponse.builder()
                                .id(jobPost.getId())
                                .title(jobPost.getTitle())
                                .description(jobPost.getDescription())
                                .status(jobPost.getStatus())
                                .companyName(jobPost.getCompany().getName())
                                .slug(jobPost.getCompany().getSlug())
                                .skills(skillMapper.toResponseList(jobPost.getSkills()))
                                .publishedOn(jobPost.getPublishedOn())
                                .earlyAccess(earlyAccess)
                                .build();
        }
}
