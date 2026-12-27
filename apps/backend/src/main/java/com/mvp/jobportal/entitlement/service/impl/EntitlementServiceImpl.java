package com.mvp.jobportal.entitlement.service.impl;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.entitlement.dto.FeatureDefinitionResponse;
import com.mvp.jobportal.entitlement.entity.FeatureDefinition;
import com.mvp.jobportal.entitlement.entity.UserEntitlement;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.entitlement.repository.FeatureDefinitionRepository;
import com.mvp.jobportal.entitlement.repository.UserEntitlementRepository;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.subscription.entity.PlanFeature;
import com.mvp.jobportal.subscription.entity.UserSubscription;
import com.mvp.jobportal.subscription.enums.SubscriptionStatus;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class EntitlementServiceImpl implements EntitlementService {

    private final UserEntitlementRepository userEntitlementRepository;
    private final FeatureDefinitionRepository featureDefinitionRepository;

    @Override
    @Transactional
    public void syncForSubscription(UserSubscription subscription) {
        if (subscription == null || subscription.getId() == null) {
            return;
        }
        userEntitlementRepository.deleteBySourceSubscriptionId(subscription.getId());

        if (subscription.getStatus() != SubscriptionStatus.ACTIVE) {
            return;
        }

        List<PlanFeature> features = subscription.getPlan().getFeatures();
        if (features == null || features.isEmpty()) {
            return;
        }

        List<UserEntitlement> entitlements = features.stream()
                .filter(PlanFeature::isActive)
                .filter(feature -> feature.getFeatureKey() != null && !feature.getFeatureKey().isBlank())
                .map(feature -> {
                    String value = feature.getFeatureValue() != null && !feature.getFeatureValue().isBlank()
                            ? feature.getFeatureValue()
                            : resolveDefaultValue(feature.getFeatureKey());
                    return UserEntitlement.builder()
                            .userId(subscription.getUser().getId())
                            .featureKey(feature.getFeatureKey())
                            .featureValue(value)
                            .sourceSubscriptionId(subscription.getId())
                            .expiresAt(subscription.getEndDate())
                            .build();
                })
                .toList();

        if (!entitlements.isEmpty()) {
            userEntitlementRepository.saveAll(entitlements);
        }
    }

    @Override
    @Transactional
    public void revokeForSubscription(UUID subscriptionId) {
        if (subscriptionId == null) {
            return;
        }
        userEntitlementRepository.deleteBySourceSubscriptionId(subscriptionId);
    }

    @Override
    public boolean hasFeature(UUID userId, FeatureKey featureKey) {
        if (userId == null || featureKey == null) {
            return false;
        }
        return userEntitlementRepository.existsActiveFeature(userId, featureKey.name(), LocalDateTime.now());
    }

    @Override
    public Map<String, String> getUserEntitlements(UUID userId) {
        if (userId == null) {
            return Map.of();
        }
        Map<String, String> result = new LinkedHashMap<>();
        List<UserEntitlement> entitlements = userEntitlementRepository.findActiveByUserId(userId, LocalDateTime.now());
        for (UserEntitlement entitlement : entitlements) {
            String value = entitlement.getFeatureValue() != null && !entitlement.getFeatureValue().isBlank()
                    ? entitlement.getFeatureValue()
                    : resolveDefaultValue(entitlement.getFeatureKey());
            result.put(entitlement.getFeatureKey(), value);
        }
        return result;
    }

    @Override
    public Set<UUID> findUserIdsWithFeature(Collection<UUID> userIds, FeatureKey featureKey) {
        if (userIds == null || userIds.isEmpty() || featureKey == null) {
            return Set.of();
        }
        return userEntitlementRepository.findActiveUserIdsWithFeature(userIds, featureKey.name(), LocalDateTime.now());
    }

    @Override
    public List<FeatureDefinitionResponse> getAvailableFeatures() {
        return featureDefinitionRepository.findAllByOrderByBuiltInDescLabelAsc()
                .stream()
                .map(def -> FeatureDefinitionResponse.builder()
                        .id(def.getId())
                        .featureKey(def.getFeatureKey())
                        .label(def.getLabel())
                        .description(def.getDescription())
                        .defaultValue(def.getDefaultValue())
                        .builtIn(def.isBuiltIn())
                        .build())
                .toList();
    }

    @Override
    public int getEarlyAccessHours() {
        String raw = featureDefinitionRepository.findByFeatureKey(FeatureKey.EARLY_JOB_ACCESS.name())
                .map(FeatureDefinition::getDefaultValue)
                .orElse(FeatureKey.EARLY_JOB_ACCESS.getDefaultValue());
        try {
            return Math.max(Integer.parseInt(raw.trim()), 0);
        } catch (Exception ex) {
            return Integer.parseInt(FeatureKey.EARLY_JOB_ACCESS.getDefaultValue());
        }
    }

    private String resolveDefaultValue(String featureKey) {
        return featureDefinitionRepository.findByFeatureKey(featureKey)
                .map(FeatureDefinition::getDefaultValue)
                .filter(v -> v != null && !v.isBlank())
                .orElse("true");
    }
}
