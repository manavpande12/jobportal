package com.mvp.jobportal.revenue.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import lombok.Builder;

@Builder
public record TopPayerResponse(
        UUID userId,
        String fullName,
        String email,
        BigDecimal totalPaid,
        BigDecimal totalFee,
        BigDecimal totalTax,
        BigDecimal netAmount,
        long paymentCount,
        LocalDateTime lastPaidAt) {
}
