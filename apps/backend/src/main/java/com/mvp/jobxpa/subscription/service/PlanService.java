
package com.mvp.jobxpa.subscription.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.subscription.dto.plan.PlanRequest;
import com.mvp.jobxpa.subscription.dto.plan.PlanResponse;
import com.mvp.jobxpa.subscription.dto.plan.PlanStatusRequest;
import com.mvp.jobxpa.user.enums.RoleType;

public interface PlanService {

    void createPlan(PlanRequest request);

    void updatePlan(UUID id, PlanRequest request);

    PlanResponse getPlanById(UUID id);

    List<PlanResponse> getAllPlans();

    List<PlanResponse> getActivePlansByRole(RoleType role, String currency);

    void updatePlanStatus(UUID id, PlanStatusRequest request);
}
