package com.mvp.jobxpa.user.dto;

import com.mvp.jobxpa.user.enums.RoleType;

import lombok.Builder;

@Builder
public record CreateUserRequest(
                String firstName,
                String lastName,
                String email,
                String password,
                RoleType role) {
}
