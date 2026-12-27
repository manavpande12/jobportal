package com.mvp.jobxpa.subscription.gateway.dto;

import java.math.BigDecimal;

import com.mvp.jobxpa.subscription.enums.PaymentStatus;

import lombok.Builder;

@Builder
public record GatewayVerificationResponse(
                PaymentStatus paymentStatus,
                boolean verified,
                String gatewayOrderId,
                String gatewayTransactionId,
                BigDecimal amount,
                BigDecimal gatewayFee,
                BigDecimal gatewayTax,
                BigDecimal netAmount,
                String currency,
                String failureReason) {
}