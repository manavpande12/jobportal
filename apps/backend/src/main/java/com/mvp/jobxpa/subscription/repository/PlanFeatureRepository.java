package com.mvp.jobxpa.subscription.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mvp.jobxpa.subscription.entity.PlanFeature;

public interface PlanFeatureRepository
        extends JpaRepository<PlanFeature, UUID> {
}
