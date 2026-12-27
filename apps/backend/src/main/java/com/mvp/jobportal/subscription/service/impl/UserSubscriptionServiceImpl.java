
package com.mvp.jobportal.subscription.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.common.exception.ConflictException;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.subscription.dto.subscription.SubscriptionRequest;
import com.mvp.jobportal.subscription.dto.subscription.SubscriptionResponse;
import com.mvp.jobportal.subscription.entity.PlanPricing;
import com.mvp.jobportal.subscription.entity.UserSubscription;
import com.mvp.jobportal.subscription.enums.PaymentStatus;
import com.mvp.jobportal.subscription.enums.PlanStatus;
import com.mvp.jobportal.subscription.enums.SubscriptionStatus;
import com.mvp.jobportal.subscription.mapper.UserSubscriptionMapper;
import com.mvp.jobportal.subscription.repository.PaymentRepository;
import com.mvp.jobportal.common.geo.CurrencyService;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.subscription.repository.PlanPricingRepository;
import com.mvp.jobportal.subscription.repository.UserSubscriptionRepository;
import com.mvp.jobportal.subscription.service.UserSubscriptionService;
import com.mvp.jobportal.user.entity.User;
import com.mvp.jobportal.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserSubscriptionServiceImpl implements UserSubscriptionService {

    private final UserSubscriptionRepository userSubscriptionRepository;
    private final PlanPricingRepository planPricingRepository;
    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;
    private final UserSubscriptionMapper userSubscriptionMapper;
    private final EntitlementService entitlementService;

    @Override
    @Transactional
    public SubscriptionResponse createSubscription(UUID userId, SubscriptionRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        boolean hasExistingSubscription = userSubscriptionRepository.existsByUser_IdAndStatusIn(userId,
                List.of(SubscriptionStatus.PENDING, SubscriptionStatus.ACTIVE));

        if (hasExistingSubscription) {
            throw new ConflictException("You already have a pending or active subscription.");
        }

        PlanPricing pricing = planPricingRepository.findById(request.pricingId())
                .orElseThrow(() -> new ResourceNotFoundException("Pricing option not found."));

        if (!pricing.isActive()) {
            throw new BadRequestException("Selected pricing option is inactive.");
        }
        if (pricing.getPlan().getStatus() != PlanStatus.ACTIVE) {
            throw new BadRequestException("Selected plan is inactive.");
        }
        String currency = pricing.getCurrency() != null ? pricing.getCurrency().trim().toUpperCase() : CurrencyService.INR;
        if (!CurrencyService.SUPPORTED_CURRENCIES.contains(currency)) {
            throw new BadRequestException("Only INR and USD currencies are supported for subscriptions.");
        }

        LocalDateTime now = LocalDateTime.now();
        boolean isFreePlan = pricing.getPrice() == null || pricing.getPrice().signum() == 0;

        UserSubscription subscription = UserSubscription.builder()
                .user(user)
                .plan(pricing.getPlan())
                .pricing(pricing)
                .amountPaid(pricing.getPrice())
                .currency(currency)
                .status(isFreePlan ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PENDING)
                .startDate(isFreePlan ? now : null)
                .endDate(null)
                .createdAt(now)
                .build();

        UserSubscription saved = userSubscriptionRepository.save(subscription);
        if (saved.getStatus() == SubscriptionStatus.ACTIVE) {
            entitlementService.syncForSubscription(saved);
        }
        return userSubscriptionMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public List<SubscriptionResponse> getMySubscriptions(UUID userId) {
        LocalDateTime now = LocalDateTime.now();
        List<UserSubscription> subscriptions = userSubscriptionRepository
                .findByUser_IdOrderByCreatedAtDesc(userId);

        for (UserSubscription subscription : subscriptions) {
            if (subscription.getStatus() == SubscriptionStatus.ACTIVE
                    && subscription.getEndDate() != null
                    && subscription.getEndDate().isBefore(now)) {
                subscription.setStatus(SubscriptionStatus.EXPIRED);
                entitlementService.revokeForSubscription(subscription.getId());
            }
        }

        return subscriptions.stream()
                .map(userSubscriptionMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public SubscriptionResponse cancelSubscription(UUID userId, UUID subscriptionId) {
        UserSubscription subscription = userSubscriptionRepository
                .findByIdAndUser_Id(subscriptionId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription not found."));

        if (subscription.getStatus() != SubscriptionStatus.PENDING
                && subscription.getStatus() != SubscriptionStatus.ACTIVE) {
            throw new BadRequestException("Only pending or active subscriptions can be cancelled.");
        }

        boolean wasPending = subscription.getStatus() == SubscriptionStatus.PENDING;
        subscription.setStatus(SubscriptionStatus.CANCELLED);
        entitlementService.revokeForSubscription(subscription.getId());

        if (wasPending) {
            paymentRepository
                    .findFirstBySubscription_IdAndStatusOrderByCreatedAtDesc(
                            subscription.getId(),
                            PaymentStatus.INITIATED)
                    .ifPresent(payment -> {
                        payment.setStatus(PaymentStatus.FAILED);
                        payment.setFailureReason("Subscription cancelled by user.");
                    });
        }

        return userSubscriptionMapper.toResponse(subscription);
    }
}
