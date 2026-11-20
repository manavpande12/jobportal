package com.mvp.jobportal.admin.dto;

import com.mvp.jobportal.user.enums.RoleType;

import lombok.Builder;

@Builder
public record UserFilterRequest(
        String search,
        Boolean deleted,
        RoleType role) {
}