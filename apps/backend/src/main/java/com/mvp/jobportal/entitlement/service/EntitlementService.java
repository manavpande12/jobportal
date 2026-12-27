package com.mvp.jobportal.entitlement.service;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

import com.mvp.jobportal.entitlement.dto.FeatureDefinitionResponse;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.subscription.entity.UserSubscription;

public interface EntitlementService {

    void syncForSubscription(UserSubscription subscription);

    void revokeForSubscription(UUID subscriptionId);

    boolean hasFeature(UUID userId, FeatureKey featureKey);

    Map<String, String> getUserEntitlements(UUID userId);

    Set<UUID> findUserIdsWithFeature(Collection<UUID> userIds, FeatureKey featureKey);

    List<FeatureDefinitionResponse> getAvailableFeatures();

    int getEarlyAccessHours();
}
