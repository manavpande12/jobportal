package com.mvp.jobportal.entitlement.repository;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobportal.entitlement.entity.UserEntitlement;

public interface UserEntitlementRepository extends JpaRepository<UserEntitlement, UUID> {

    @Query("""
            SELECT COUNT(e) > 0
            FROM UserEntitlement e
            WHERE e.userId = :userId
              AND e.featureKey = :featureKey
              AND (e.expiresAt IS NULL OR e.expiresAt > :now)
            """)
    boolean existsActiveFeature(
            @Param("userId") UUID userId,
            @Param("featureKey") String featureKey,
            @Param("now") LocalDateTime now);

    @Query("""
            SELECT e
            FROM UserEntitlement e
            WHERE e.userId = :userId
              AND (e.expiresAt IS NULL OR e.expiresAt > :now)
            """)
    List<UserEntitlement> findActiveByUserId(
            @Param("userId") UUID userId,
            @Param("now") LocalDateTime now);

    @Query("""
            SELECT DISTINCT e.userId
            FROM UserEntitlement e
            WHERE e.userId IN :userIds
              AND e.featureKey = :featureKey
              AND (e.expiresAt IS NULL OR e.expiresAt > :now)
            """)
    Set<UUID> findActiveUserIdsWithFeature(
            @Param("userIds") Collection<UUID> userIds,
            @Param("featureKey") String featureKey,
            @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    void deleteBySourceSubscriptionId(UUID sourceSubscriptionId);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    void deleteByFeatureKey(String featureKey);
}
