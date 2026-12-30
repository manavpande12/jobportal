package com.mvp.jobxpa.admin.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.user.enums.RoleType;

import lombok.Builder;

@Builder
public record UserInfoResponse(
        UUID id,
        String firstName,
        String lastName,
        String email,
        String profilePictureUrl,
        RoleType role,
        boolean deleted,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {

}
