package com.mvp.jobxpa.recruiter.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobxpa.recruiter.entity.RecruiterProfile;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface RecruiterProfileRepository extends JpaRepository<RecruiterProfile, UUID> {
        @Query("""
                            SELECT rp
                            FROM RecruiterProfile rp
                            LEFT JOIN FETCH rp.company
                            WHERE rp.user.id = :userId
                              AND rp.user.deleted = false
                        """)
        Optional<RecruiterProfile> findActiveUserById(@Param("userId") UUID userId);

        @Query("""
                            SELECT rp
                            FROM RecruiterProfile rp
                            JOIN FETCH rp.user
                            LEFT JOIN FETCH rp.company
                            WHERE rp.user.id = :userId
                        """)
        Optional<RecruiterProfile> findAnyUserById(@Param("userId") UUID userId);

        @Query("""
                            SELECT rp
                            FROM RecruiterProfile rp
                            JOIN FETCH rp.user
                            WHERE rp.company.id = :companyId
                              AND rp.user.deleted = false
                        """)
        List<RecruiterProfile> findActiveRecruitersByCompanyId(@Param("companyId") UUID companyId);

        boolean existsByUserId(UUID userId);

        long countByCompanyIdAndUserDeletedFalse(UUID companyId);

        @Query("""
                            SELECT rp.company.id, COUNT(rp)
                            FROM RecruiterProfile rp
                            WHERE rp.company.id IN :companyIds
                              AND rp.user.deleted = false
                            GROUP BY rp.company.id
                        """)
        List<Object[]> countActiveRecruitersByCompanyIds(@Param("companyIds") Collection<UUID> companyIds);

        Page<RecruiterProfile> findByCompanyId(UUID companyId, Pageable pageable);
}