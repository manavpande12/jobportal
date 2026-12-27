package com.mvp.jobxpa.subscription.gateway.dto;

import lombok.Builder;

@Builder
public record GatewayOrderResponse(
                String gatewayOrderId,
                String gatewayKeyId) {
}