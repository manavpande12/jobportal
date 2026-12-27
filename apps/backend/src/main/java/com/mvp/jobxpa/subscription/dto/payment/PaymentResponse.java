package com.mvp.jobxpa.subscription.dto.payment;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.subscription.enums.PaymentGateway;
import com.mvp.jobxpa.subscription.enums.PaymentStatus;

import lombok.Builder;

@Builder
public record PaymentResponse(
        UUID id,
        UUID subscriptionId,
        BigDecimal amount,
        BigDecimal gatewayFee,
        BigDecimal gatewayTax,
        BigDecimal netAmount,
        String currency,
        String gatewayTransactionId,
        String gatewayOrderId,
        PaymentGateway paymentGateway,
        PaymentStatus status,
        String failureReason,
        LocalDateTime paidAt,
        LocalDateTime createdAt) {
}