package com.mvp.jobportal.subscription.initializer;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.entitlement.enums.FeatureKey;
import com.mvp.jobportal.entitlement.service.EntitlementService;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest.FeatureRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest.PricingRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanStatusRequest;
import com.mvp.jobportal.subscription.entity.Plan;
import com.mvp.jobportal.subscription.entity.PlanFeature;
import com.mvp.jobportal.subscription.entity.PlanPricing;
import com.mvp.jobportal.subscription.enums.BillingCycle;
import com.mvp.jobportal.subscription.enums.PlanStatus;
import com.mvp.jobportal.subscription.enums.SubscriptionStatus;
import com.mvp.jobportal.subscription.repository.PlanRepository;
import com.mvp.jobportal.subscription.repository.UserSubscriptionRepository;
import com.mvp.jobportal.subscription.service.PlanService;
import com.mvp.jobportal.user.enums.RoleType;

import lombok.RequiredArgsConstructor;

@Component
@Order(2)
@RequiredArgsConstructor
public class PlanInitializer implements CommandLineRunner {

    private final PlanRepository planRepository;
    private final PlanService planService;
    private final UserSubscriptionRepository userSubscriptionRepository;
    private final EntitlementService entitlementService;

    @Override
    @Transactional
    public void run(String... args) {
        String earlyHours = FeatureKey.EARLY_JOB_ACCESS.getDefaultValue();

        syncPlan(PlanRequest.builder()
                .name("Free").code("FREE")
                .description("Start exploring job opportunities and apply to jobs at no cost.")
                .highlighted(false).badge("FREE").cta("Get Started").role(RoleType.ROLE_JOB_SEEKER)
                .features(List.of(
                        feature(1, "Access to public job posts (" + earlyHours + "h after posting)", null),
                        feature(2, "Unlimited job applications", null)))
                .pricingOptions(List.of(
                        price("0", "USD", BillingCycle.ONE_TIME),
                        price("0", "INR", BillingCycle.ONE_TIME)))
                .build());

        syncPlan(PlanRequest.builder()
                .name("Featured Candidate").code("FEATURED")
                .description("Stand out from other candidates, get early access to opportunities, and improve your visibility to recruiters.")
                .highlighted(true).badge("Most Popular").cta("Upgrade Now").role(RoleType.ROLE_JOB_SEEKER)
                .features(List.of(
                        feature(1, "Everything included in Free", null),
                        feature(2, "Exclusive Featured Candidate badge", FeatureKey.FEATURED_BADGE),
                        feature(3, "Highlighted candidate profile", FeatureKey.HIGHLIGHTED_PROFILE),
                        feature(4, "Enhanced recruiter visibility", null),
                        feature(5, "Instant access to new job postings", FeatureKey.EARLY_JOB_ACCESS)))
                .pricingOptions(List.of(
                        price("199.00", "INR", BillingCycle.MONTHLY),
                        price("1499.00", "INR", BillingCycle.YEARLY),
                        price("4.99", "USD", BillingCycle.MONTHLY),
                        price("39.00", "USD", BillingCycle.YEARLY)))
                .build());
    }

    private FeatureRequest feature(int order, String name, FeatureKey key) {
        return FeatureRequest.builder()
                .displayOrder(order)
                .featureName(name)
                .featureKey(key != null ? key.name() : null)
                .featureValue(key != null ? key.getDefaultValue() : null)
                .build();
    }

    private PricingRequest price(String amount, String currency, BillingCycle cycle) {
        return PricingRequest.builder().price(new BigDecimal(amount)).currency(currency).billingCycle(cycle).build();
    }

    private void syncPlan(PlanRequest req) {
        Plan existing = planRepository.findByCode(req.code()).orElse(null);
        if (existing == null) {
            planService.createPlan(req);
            Plan created = planRepository.findByCode(req.code())
                    .orElseThrow(() -> new BadRequestException("Plan was not created: " + req.code()));
            planService.updatePlanStatus(created.getId(), PlanStatusRequest.builder().status(PlanStatus.ACTIVE).build());
            return;
        }
        if (hasChanges(existing, req)) {
            planService.updatePlan(existing.getId(), req);
        } else {
            userSubscriptionRepository.findByPlan_IdAndStatus(existing.getId(), SubscriptionStatus.ACTIVE)
                    .forEach(entitlementService::syncForSubscription);
        }
    }

    private boolean hasChanges(Plan p, PlanRequest r) {
        boolean metaChanged = !Objects.equals(p.getName(), r.name())
                || !Objects.equals(p.getDescription(), r.description())
                || p.isHighlighted() != r.highlighted()
                || !Objects.equals(p.getBadge(), r.badge())
                || !Objects.equals(p.getCta(), r.cta())
                || p.getRole() != r.role();
        if (metaChanged) return true;

        List<PlanFeature> features = p.getFeatures().stream()
                .filter(PlanFeature::isActive)
                .sorted(Comparator.comparingInt(PlanFeature::getDisplayOrder))
                .toList();
        if (features.size() != r.features().size()) return true;
        for (int i = 0; i < features.size(); i++) {
            PlanFeature cur = features.get(i);
            FeatureRequest tgt = r.features().get(i);
            if (!Objects.equals(cur.getFeatureName(), tgt.featureName())
                    || !Objects.equals(cur.getFeatureKey(), tgt.featureKey())
                    || !Objects.equals(cur.getFeatureValue(), tgt.featureValue())
                    || !Objects.equals(cur.getDisplayOrder(), tgt.displayOrder())) return true;
        }

        List<PlanPricing> prices = p.getPricingOptions().stream().filter(PlanPricing::isActive).toList();
        if (prices.size() != r.pricingOptions().size()) return true;
        return r.pricingOptions().stream().anyMatch(tgt -> prices.stream()
                .noneMatch(cur -> cur.getBillingCycle() == tgt.billingCycle()
                        && Objects.equals(cur.getCurrency(), tgt.currency())
                        && cur.getPrice().compareTo(tgt.price()) == 0));
    }
}
