
package com.mvp.jobxpa.subscription.dto.plan;

import com.mvp.jobxpa.subscription.enums.PlanStatus;

import jakarta.validation.constraints.NotNull;
import lombok.Builder;

@Builder
public record PlanStatusRequest(

        @NotNull PlanStatus status

) {
}
