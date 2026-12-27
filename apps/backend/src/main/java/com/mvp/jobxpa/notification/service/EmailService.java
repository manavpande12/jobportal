package com.mvp.jobxpa.notification.service;

import com.mvp.jobxpa.notification.dto.SendOtpEmailRequest;

public interface EmailService {
    void sendOtpInEmail(SendOtpEmailRequest request);

}