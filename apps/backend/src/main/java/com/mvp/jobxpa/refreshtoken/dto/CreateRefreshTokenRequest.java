package com.mvp.jobxpa.refreshtoken.dto;

import java.time.LocalDateTime;

import com.mvp.jobxpa.user.entity.User;

import lombok.Builder;

@Builder
public record CreateRefreshTokenRequest(
        String token,
        User user,
        String userAgent,
        String ipAddress,
        String sessionId,
        DeviceMetaData device,
        LocalDateTime expiryDate) {
}