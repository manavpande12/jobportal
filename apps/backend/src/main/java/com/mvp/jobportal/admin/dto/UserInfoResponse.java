package com.mvp.jobportal.admin.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobportal.user.enums.RoleType;

import lombok.Builder;

@Builder
public record UserInfoResponse(
        UUID id,
        String firstName,
        String lastName,
        String email,
        RoleType role,
        boolean deleted,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {

}
