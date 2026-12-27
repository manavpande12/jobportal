
package com.mvp.jobxpa.subscription.dto.subscription;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.subscription.enums.BillingCycle;
import com.mvp.jobxpa.subscription.enums.SubscriptionStatus;

import lombok.Builder;

@Builder
public record SubscriptionResponse(

                UUID id,
                UUID planId,
                String planName,
                String planCode,
                BigDecimal amountPaid,
                String currency,
                Integer validityDays,
                BillingCycle billingCycle,
                SubscriptionStatus status,
                LocalDateTime startDate,
                LocalDateTime endDate,
                LocalDateTime createdAt

) {
}
