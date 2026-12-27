package com.mvp.jobxpa.admin.dto;

import com.mvp.jobxpa.user.enums.RoleType;

import lombok.Builder;

@Builder
public record UserFilterRequest(
        String search,
        Boolean deleted,
        RoleType role) {
}