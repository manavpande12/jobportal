
package com.mvp.jobxpa.subscription.service.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.common.exception.ConflictException;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.entitlement.service.EntitlementService;
import com.mvp.jobxpa.subscription.dto.plan.PlanRequest;
import com.mvp.jobxpa.subscription.dto.plan.PlanResponse;
import com.mvp.jobxpa.subscription.dto.plan.PlanStatusRequest;
import com.mvp.jobxpa.subscription.entity.Plan;
import com.mvp.jobxpa.subscription.entity.UserSubscription;
import com.mvp.jobxpa.subscription.enums.PlanStatus;
import com.mvp.jobxpa.subscription.enums.SubscriptionStatus;
import com.mvp.jobxpa.subscription.mapper.PlanMapper;
import com.mvp.jobxpa.subscription.repository.PlanRepository;
import com.mvp.jobxpa.subscription.repository.UserSubscriptionRepository;
import com.mvp.jobxpa.subscription.service.PlanService;
import com.mvp.jobxpa.user.enums.RoleType;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PlanServiceImpl implements PlanService {
    private final PlanRepository planRepository;
    private final PlanMapper planMapper;
    private final UserSubscriptionRepository userSubscriptionRepository;
    private final EntitlementService entitlementService;

    @Override
    @Transactional
    @CacheEvict(value = { "plans-all", "plans-active" }, allEntries = true)
    public void createPlan(PlanRequest request) {
        if (planRepository.existsByCode(request.code())) {
            throw new ConflictException("Plan code already exists: " + request.code());
        }
        Plan plan = planMapper.toEntity(request);
        plan.setStatus(PlanStatus.ARCHIVED);
        planRepository.save(plan);

    }

    @Override
    @Transactional
    @CacheEvict(value = { "plans-all", "plans-active" }, allEntries = true)
    public void updatePlan(UUID id, PlanRequest request) {
        Plan plan = getPlanEntity(id);

        if (planRepository.existsByCodeAndIdNot(request.code(), id)) {
            throw new ConflictException("Plan code already exists: " + request.code());
        }

        planMapper.updateEntity(plan, request);

        if (plan.getStatus() != PlanStatus.ACTIVE) {

            userSubscriptionRepository.failPendingSubscriptionsByPlanId(
                    plan.getId(),
                    SubscriptionStatus.PENDING,
                    SubscriptionStatus.FAILED);

        } else {

            List<UUID> inactivePricingIds = plan.getPricingOptions()
                    .stream()
                    .filter(pricing -> !pricing.isActive())
                    .map(pricing -> pricing.getId())
                    .filter(java.util.Objects::nonNull)
                    .toList();

            if (!inactivePricingIds.isEmpty()) {
                userSubscriptionRepository.failPendingSubscriptionsByPricingIds(
                        inactivePricingIds,
                        SubscriptionStatus.PENDING,
                        SubscriptionStatus.FAILED);
            }

            List<UserSubscription> activeSubs = userSubscriptionRepository
                    .findByPlan_IdAndStatus(plan.getId(), SubscriptionStatus.ACTIVE);
            for (UserSubscription sub : activeSubs) {
                entitlementService.syncForSubscription(sub);
            }
        }
    }

    @Override
    public PlanResponse getPlanById(UUID id) {
        Plan plan = getPlanEntity(id);
        return planMapper.toResponse(plan);
    }

    @Override
    @Cacheable("plans-all")
    public List<PlanResponse> getAllPlans() {
        return planRepository.findAll()
                .stream()
                .map(planMapper::toResponse)
                .toList();
    }

    @Override
    @Cacheable(value = "plans-active", key = "#role.name() + ':' + (#currency != null && 'USD'.equalsIgnoreCase(#currency.trim()) ? 'USD' : 'INR')")
    public List<PlanResponse> getActivePlansByRole(RoleType role, String currency) {
        String targetCurrency = currency != null && "USD".equalsIgnoreCase(currency.trim()) ? "USD" : "INR";
        return planRepository
                .findByRoleAndStatus(role, PlanStatus.ACTIVE)
                .stream()
                .map(plan -> planMapper.toResponseForCurrency(plan, targetCurrency))
                .toList();
    }

    @Override
    @Transactional
    @CacheEvict(value = { "plans-all", "plans-active" }, allEntries = true)
    public void updatePlanStatus(UUID id, PlanStatusRequest request) {
        Plan plan = getPlanEntity(id);

        plan.setStatus(request.status());

        if (request.status() != PlanStatus.ACTIVE) {
            userSubscriptionRepository.failPendingSubscriptionsByPlanId(
                    plan.getId(),
                    SubscriptionStatus.PENDING,
                    SubscriptionStatus.FAILED);
        }
    }

    private Plan getPlanEntity(UUID id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plan not found with ID: " + id));
    }
}
