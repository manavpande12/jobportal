package com.mvp.jobxpa.subscription.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.subscription.dto.payment.PaymentCheckoutResponse;
import com.mvp.jobxpa.subscription.dto.payment.PaymentRequest;
import com.mvp.jobxpa.subscription.dto.payment.PaymentResponse;
import com.mvp.jobxpa.subscription.dto.payment.PaymentVerificationRequest;

public interface PaymentService {

    PaymentCheckoutResponse initiatePayment(UUID userId, PaymentRequest request);

    List<PaymentResponse> getSubscriptionPayments(UUID userId, UUID subscriptionId);

    PaymentResponse verifyPayment(UUID userId, PaymentVerificationRequest request);

}