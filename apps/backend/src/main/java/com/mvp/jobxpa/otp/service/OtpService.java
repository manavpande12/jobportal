package com.mvp.jobxpa.otp.service;

import com.mvp.jobxpa.otp.dto.InValidateOtpRequest;
import com.mvp.jobxpa.otp.dto.SendOtpRequest;
import com.mvp.jobxpa.otp.dto.ValidateOtpRequest;

public interface OtpService {
    void generateAndSendOtp(SendOtpRequest request);

    void validateOtp(ValidateOtpRequest request);

    void inValidateOtp(InValidateOtpRequest request);
}
