package com.mvp.jobportal.entitlement.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.mvp.jobportal.entitlement.entity.FeatureDefinition;

public interface FeatureDefinitionRepository extends JpaRepository<FeatureDefinition, UUID> {

    boolean existsByFeatureKey(String featureKey);

    Optional<FeatureDefinition> findByFeatureKey(String featureKey);

    List<FeatureDefinition> findAllByOrderByBuiltInDescLabelAsc();

    @Query("SELECT COUNT(f) > 0 FROM PlanFeature f WHERE f.featureKey = :featureKey AND f.active = true")
    boolean existsActivePlanBinding(@Param("featureKey") String featureKey);
}
