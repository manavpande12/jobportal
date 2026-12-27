package com.mvp.jobportal.refreshtoken.dto;

import com.mvp.jobportal.refreshtoken.enums.DeviceType;
import lombok.Builder;

import java.time.LocalDateTime;

@Builder
public record SessionResponse(
        String sessionId,
        String browser,
        String operatingSystem,
        String deviceName,
        DeviceType deviceType,
        String ipAddress,
        LocalDateTime createdAt,
        LocalDateTime lastUsedAt,
        LocalDateTime expiryDate,
        boolean current) {
}
