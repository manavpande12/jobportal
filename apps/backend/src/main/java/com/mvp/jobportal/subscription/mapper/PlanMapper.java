
package com.mvp.jobportal.subscription.mapper;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.mvp.jobportal.subscription.dto.plan.PlanRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanResponse;
import com.mvp.jobportal.subscription.entity.Plan;
import com.mvp.jobportal.subscription.entity.PlanFeature;
import com.mvp.jobportal.subscription.entity.PlanPricing;
import com.mvp.jobportal.subscription.enums.BillingCycle;

@Component
public class PlanMapper {

    public Plan toEntity(PlanRequest request) {
        Plan plan = Plan.builder()
                .name(request.name())
                .code(request.code())
                .description(request.description())
                .highlighted(request.highlighted())
                .badge(request.badge())
                .cta(request.cta())
                .role(request.role())
                .features(new ArrayList<>())
                .pricingOptions(new ArrayList<>())
                .build();

        request.features().forEach(feature -> {
            PlanFeature planFeature = PlanFeature.builder()
                    .featureName(feature.featureName())
                    .featureKey(feature.featureKey())
                    .featureValue(feature.featureValue())
                    .displayOrder(feature.displayOrder())
                    .active(true)
                    .plan(plan)
                    .build();

            plan.getFeatures().add(planFeature);
        });

        request.pricingOptions().forEach(pricing -> {
            String currency = normalizeCurrency(pricing.currency());
            PlanPricing planPricing = PlanPricing.builder()
                    .price(pricing.price())
                    .currency(currency)
                    .validityDays(getValidityDays(pricing.billingCycle()))
                    .billingCycle(pricing.billingCycle())
                    .active(true)
                    .plan(plan)
                    .build();
            plan.getPricingOptions().add(planPricing);
        });

        return plan;
    }

    public void updateEntity(Plan plan, PlanRequest request) {
        plan.setName(request.name());
        plan.setCode(request.code());
        plan.setDescription(request.description());
        plan.setHighlighted(request.highlighted());
        plan.setBadge(request.badge());
        plan.setCta(request.cta());
        plan.setRole(request.role());

        plan.getFeatures().clear();
        request.features().forEach(feature -> {
            PlanFeature planFeature = PlanFeature.builder()
                    .featureName(feature.featureName())
                    .featureKey(feature.featureKey())
                    .featureValue(feature.featureValue())
                    .displayOrder(feature.displayOrder())
                    .active(true)
                    .plan(plan)
                    .build();
            plan.getFeatures().add(planFeature);
        });

        plan.getPricingOptions().forEach(pricing -> pricing.setActive(false));
        request.pricingOptions().forEach(requested -> {
            int validityDays = getValidityDays(requested.billingCycle());
            String currency = normalizeCurrency(requested.currency());

            PlanPricing existing = plan.getPricingOptions()
                    .stream()
                    .filter(pricing -> pricing.getPrice().compareTo(requested.price()) == 0
                            && currency.equalsIgnoreCase(pricing.getCurrency())
                            && pricing.getValidityDays() == validityDays
                            && pricing.getBillingCycle() == requested.billingCycle())
                    .findFirst()
                    .orElse(null);

            if (existing != null) {
                existing.setActive(true);
            } else {
                PlanPricing newPricing = PlanPricing.builder()
                        .plan(plan)
                        .price(requested.price())
                        .currency(currency)
                        .validityDays(validityDays)
                        .billingCycle(requested.billingCycle())
                        .active(true)
                        .build();
                plan.getPricingOptions().add(newPricing);
            }
        });
    }

    public PlanResponse toResponse(Plan plan) {

        return PlanResponse.builder()
                .id(plan.getId())
                .name(plan.getName())
                .code(plan.getCode())
                .description(plan.getDescription())
                .highlighted(plan.isHighlighted())
                .badge(plan.getBadge())
                .cta(plan.getCta())
                .role(plan.getRole())
                .status(plan.getStatus())
                .features(toFeatureResponses(plan.getFeatures()))
                .pricingOptions(toPricingResponses(plan.getPricingOptions()))
                .createdAt(plan.getCreatedAt())
                .updatedAt(plan.getUpdatedAt())
                .build();
    }

    private List<PlanResponse.FeatureResponse> toFeatureResponses(List<PlanFeature> features) {
        return features.stream()
                .filter(PlanFeature::isActive)
                .map(feature -> PlanResponse.FeatureResponse.builder()
                        .id(feature.getId())
                        .featureName(feature.getFeatureName())
                        .featureKey(feature.getFeatureKey())
                        .featureValue(feature.getFeatureValue())
                        .displayOrder(feature.getDisplayOrder())
                        .build())
                .toList();
    }

    private List<PlanResponse.PricingResponse> toPricingResponses(List<PlanPricing> pricingOptions) {
        return pricingOptions.stream()
                .filter(PlanPricing::isActive)
                .map(pricing -> PlanResponse.PricingResponse.builder()
                        .id(pricing.getId())
                        .price(pricing.getPrice())
                        .currency(pricing.getCurrency())
                        .validityDays(pricing.getValidityDays())
                        .billingCycle(pricing.getBillingCycle())
                        .build())
                .toList();
    }

    public PlanResponse toResponseForCurrency(Plan plan, String currency) {
        List<PlanResponse.PricingResponse> filtered = plan.getPricingOptions().stream()
                .filter(PlanPricing::isActive)
                .filter(pricing -> currency.equalsIgnoreCase(pricing.getCurrency()))
                .map(pricing -> PlanResponse.PricingResponse.builder()
                        .id(pricing.getId())
                        .price(pricing.getPrice())
                        .currency(pricing.getCurrency())
                        .validityDays(pricing.getValidityDays())
                        .billingCycle(pricing.getBillingCycle())
                        .build())
                .toList();

        return PlanResponse.builder()
                .id(plan.getId())
                .name(plan.getName())
                .code(plan.getCode())
                .description(plan.getDescription())
                .highlighted(plan.isHighlighted())
                .badge(plan.getBadge())
                .cta(plan.getCta())
                .role(plan.getRole())
                .status(plan.getStatus())
                .features(toFeatureResponses(plan.getFeatures()))
                .pricingOptions(filtered.isEmpty() ? toPricingResponses(plan.getPricingOptions()) : filtered)
                .createdAt(plan.getCreatedAt())
                .updatedAt(plan.getUpdatedAt())
                .build();
    }

    private String normalizeCurrency(String currency) {
        if (currency == null || currency.isBlank()) {
            return "INR";
        }
        String upper = currency.trim().toUpperCase();
        return "USD".equals(upper) ? "USD" : "INR";
    }

    private int getValidityDays(BillingCycle billingCycle) {
        return switch (billingCycle) {
            case ONE_TIME -> 30;
            case MONTHLY -> 30;
            case QUARTERLY -> 90;
            case YEARLY -> 365;
        };
    }
}
