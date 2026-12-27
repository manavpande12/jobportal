package com.mvp.jobportal.entitlement.dto;

import java.util.UUID;

import lombok.Builder;

@Builder
public record FeatureDefinitionResponse(
        UUID id,
        String featureKey,
        String label,
        String description,
        String defaultValue,
        boolean builtIn) {
}
