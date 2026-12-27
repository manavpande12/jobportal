package com.mvp.jobportal.application.specification;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.data.jpa.domain.Specification;

import com.mvp.jobportal.application.entity.Application;
import com.mvp.jobportal.application.enums.ApplicationStatus;
import com.mvp.jobportal.entitlement.entity.UserEntitlement;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.jobpost.entity.JobPost;
import com.mvp.jobportal.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobportal.skill.entity.Skill;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Subquery;

public final class ApplicationSpecification {

    private ApplicationSpecification() {
    }

    public static Specification<Application> byJobSeeker(UUID userId) {
        return (root, query, cb) -> cb.equal(root.get("user").get("id"), userId);
    }

    public static Specification<Application> byRecruiter(UUID userId, UUID companyId) {
        return (root, query, cb) -> cb.and(
                cb.equal(root.get("jobPost").get("createdBy").get("id"), userId),
                cb.equal(root.get("jobPost").get("company").get("id"), companyId));
    }

    public static Specification<Application> byCompany(UUID companyId) {
        return (root, query, cb) -> cb.equal(
                root.get("jobPost").get("company").get("id"), companyId);
    }

    public static Specification<Application> status(ApplicationStatus status) {
        return (root, query, cb) -> cb.equal(root.get("status"), status);
    }

    public static Specification<Application> search(String search) {
        return (root, query, cb) -> {
            String value = "%" + search.trim().toLowerCase() + "%";
            var user = root.get("user");
            var fullName = cb.concat(cb.concat(cb.lower(user.get("firstName")), " "), cb.lower(user.get("lastName")));

            return cb.or(
                    cb.like(cb.lower(root.get("jobPost").get("title")), value),
                    cb.like(cb.lower(root.get("jobPost").get("company").get("name")), value),
                    cb.like(fullName, value),
                    cb.like(cb.lower(user.get("email")), value));
        };
    }

    public static Specification<Application> appliedSince(LocalDateTime since) {
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("appliedAt"), since);
    }

    public static Specification<Application> featuredOnly() {
        return (root, query, cb) -> {
            Subquery<UUID> sub = query.subquery(UUID.class);
            var entitlement = sub.from(UserEntitlement.class);
            LocalDateTime now = LocalDateTime.now();
            sub.select(entitlement.get("id"))
                    .where(
                            cb.equal(entitlement.get("userId"), root.get("user").get("id")),
                            cb.equal(entitlement.get("featureKey"), FeatureKey.FEATURED_BADGE.name()),
                            cb.or(
                                    cb.isNull(entitlement.get("expiresAt")),
                                    cb.greaterThan(entitlement.get("expiresAt"), now)));
            return cb.exists(sub);
        };
    }

    public static Specification<Application> minSkillMatch(int minPercent) {
        return (root, query, cb) -> {
            // Total skills required by the job post
            Subquery<Long> requiredSub = query.subquery(Long.class);
            var reqJob = requiredSub.from(JobPost.class);
            Join<JobPost, Skill> reqSkill = reqJob.join("skills");
            requiredSub.select(cb.count(reqSkill.get("id")))
                    .where(cb.equal(reqJob.get("id"), root.get("jobPost").get("id")));

            // Candidate skill IDs
            Subquery<Long> candidateSkillIds = query.subquery(Long.class);
            var profile = candidateSkillIds.from(JobSeekerProfile.class);
            Join<JobSeekerProfile, Skill> candSkill = profile.join("skills");
            candidateSkillIds.select(candSkill.get("id"))
                    .where(cb.equal(profile.get("user").get("id"), root.get("user").get("id")));

            // Matched skills count
            Subquery<Long> matchedSub = query.subquery(Long.class);
            var matchJob = matchedSub.from(JobPost.class);
            Join<JobPost, Skill> matchSkill = matchJob.join("skills");
            matchedSub.select(cb.count(matchSkill.get("id")))
                    .where(
                            cb.equal(matchJob.get("id"), root.get("jobPost").get("id")),
                            matchSkill.get("id").in(candidateSkillIds));

            return cb.and(
                    cb.greaterThan(requiredSub, 0L),
                    cb.greaterThanOrEqualTo(
                            cb.prod(matchedSub, 100L),
                            cb.prod(requiredSub, (long) minPercent)));
        };
    }

    public static Specification<Application> activeRelations() {
        return (root, query, cb) -> cb.and(
                cb.isFalse(root.get("user").get("deleted")),
                cb.isFalse(root.get("jobPost").get("deleted")));
    }
}
