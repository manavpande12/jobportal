package com.mvp.jobxpa.subscription.gateway;

import com.mvp.jobxpa.subscription.enums.PaymentGateway;
import com.mvp.jobxpa.subscription.gateway.dto.GatewayOrderRequest;
import com.mvp.jobxpa.subscription.gateway.dto.GatewayOrderResponse;
import com.mvp.jobxpa.subscription.gateway.dto.GatewayVerificationRequest;
import com.mvp.jobxpa.subscription.gateway.dto.GatewayVerificationResponse;

public interface PaymentGatewayService {
    String getGatewayKeyId();

    PaymentGateway getGatewayType();

    GatewayOrderResponse createOrder(GatewayOrderRequest request);

    GatewayVerificationResponse verifyPayment(GatewayVerificationRequest request);
}