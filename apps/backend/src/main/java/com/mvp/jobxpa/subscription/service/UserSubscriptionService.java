
package com.mvp.jobxpa.subscription.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.subscription.dto.subscription.SubscriptionRequest;
import com.mvp.jobxpa.subscription.dto.subscription.SubscriptionResponse;

public interface UserSubscriptionService {

    SubscriptionResponse createSubscription(UUID userId, SubscriptionRequest request);

    List<SubscriptionResponse> getMySubscriptions(UUID userId);

    SubscriptionResponse cancelSubscription(UUID userId, UUID subscriptionId);
}
