package com.mvp.jobxpa.user.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.mvp.jobxpa.user.enums.RoleType;

import lombok.Builder;

@Builder
public record UserResponse(
                UUID id,
                String firstName,
                String lastName,
                String email,
                String profilePictureUrl,
                RoleType role,
                LocalDateTime createdAt,
                LocalDateTime updatedAt) {

}
