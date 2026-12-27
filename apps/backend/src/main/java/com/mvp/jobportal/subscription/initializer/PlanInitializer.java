package com.mvp.jobportal.subscription.initializer;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest.FeatureRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanRequest.PricingRequest;
import com.mvp.jobportal.subscription.dto.plan.PlanStatusRequest;
import com.mvp.jobportal.subscription.entity.Plan;
import com.mvp.jobportal.subscription.enums.BillingCycle;
import com.mvp.jobportal.subscription.enums.PlanStatus;
import com.mvp.jobportal.subscription.repository.PlanRepository;
import com.mvp.jobportal.subscription.service.PlanService;
import com.mvp.jobportal.user.enums.RoleType;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class PlanInitializer implements CommandLineRunner {

    private final PlanRepository planRepository;
    private final PlanService planService;

    @Override
    public void run(String... args) throws Exception {
        seedPlan();
    }

    private void seedPlan() {

        // FREE PLAN
        if (!planRepository.existsByCode("FREE")) {

            PlanRequest request = PlanRequest.builder()
                    .name("Free")
                    .code("FREE")
                    .description("Start exploring job opportunities and apply to jobs at no cost.")
                    .highlighted(false)
                    .badge("FREE")
                    .cta("Get Started")
                    .role(RoleType.ROLE_JOB_SEEKER)
                    .features(List.of(
                            FeatureRequest.builder()
                                    .displayOrder(1)
                                    .featureName("Access to all job posts")
                                    .build(),
                            FeatureRequest.builder()
                                    .displayOrder(2)
                                    .featureName("Unlimited job applications")
                                    .build()))
                    .pricingOptions(List.of(
                            PricingRequest.builder()
                                    .price(BigDecimal.ZERO)
                                    .billingCycle(BillingCycle.ONE_TIME)
                                    .build()))
                    .build();

            planService.createPlan(request);
            activatePlan("FREE");
        }

        // FEATURED CANDIDATE PLAN
        if (!planRepository.existsByCode("FEATURED")) {

            PlanRequest request = PlanRequest.builder()
                    .name("Featured Candidate")
                    .code("FEATURED")
                    .description(
                            "Stand out from other candidates, get early access to opportunities, and improve your visibility to recruiters.")
                    .highlighted(true)
                    .badge("Most Popular")
                    .cta("Upgrade Now")
                    .role(RoleType.ROLE_JOB_SEEKER)
                    .features(List.of(
                            FeatureRequest.builder()
                                    .displayOrder(1)
                                    .featureName("Everything included in Free")
                                    .build(),
                            FeatureRequest.builder()
                                    .displayOrder(2)
                                    .featureName("Exclusive Featured Candidate badge")
                                    .build(),
                            FeatureRequest.builder()
                                    .displayOrder(3)
                                    .featureName("Highlighted candidate profile")
                                    .build(),
                            FeatureRequest.builder()
                                    .displayOrder(4)
                                    .featureName("Enhanced recruiter visibility")
                                    .build(),
                            FeatureRequest.builder()
                                    .displayOrder(5)
                                    .featureName("Instant access to new job postings")
                                    .build()))
                    .pricingOptions(List.of(
                            PricingRequest.builder()
                                    .price(new BigDecimal("9.99"))
                                    .billingCycle(BillingCycle.MONTHLY)
                                    .build(),
                            PricingRequest.builder()
                                    .price(new BigDecimal("99.00"))
                                    .billingCycle(BillingCycle.YEARLY)
                                    .build()))
                    .build();

            planService.createPlan(request);
            activatePlan("FEATURED");
        }
    }

    private void activatePlan(String code) {
        Plan plan = planRepository.findByCode(code)
                .orElseThrow(() -> new BadRequestException("Plan was not created: " + code));
        planService.updatePlanStatus(plan.getId(),
                PlanStatusRequest.builder().status(PlanStatus.ACTIVE).build());
    }
}