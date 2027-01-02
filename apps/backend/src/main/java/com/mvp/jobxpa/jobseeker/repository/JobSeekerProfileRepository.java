package com.mvp.jobxpa.jobseeker.repository;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobxpa.jobseeker.entity.JobSeekerProfile;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface JobSeekerProfileRepository extends JpaRepository<JobSeekerProfile, UUID> {
        @Query("""
                        SELECT DISTINCT p
                        FROM JobSeekerProfile p
                        JOIN FETCH p.user
                        LEFT JOIN FETCH p.skills
                        WHERE p.user.id = :userId
                        AND p.user.deleted = false
                        """)
        Optional<JobSeekerProfile> findActiveUserById(
                        @Param("userId") UUID userId);

        @Query("""
                        SELECT DISTINCT p
                        FROM JobSeekerProfile p
                        JOIN FETCH p.user
                        LEFT JOIN FETCH p.skills
                        WHERE p.user.id = :userId
                        """)
        Optional<JobSeekerProfile> findAnyUserById(
                        @Param("userId") UUID userId);

        boolean existsByUserId(UUID userId);

        @EntityGraph(attributePaths = { "user", "skills" })
        List<JobSeekerProfile> findAllByUser_IdInAndUser_DeletedFalse(Collection<UUID> userIds);
}