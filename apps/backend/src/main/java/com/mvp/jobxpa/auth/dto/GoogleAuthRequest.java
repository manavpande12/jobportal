package com.mvp.jobxpa.auth.dto;

import com.mvp.jobxpa.user.enums.RoleType;
import jakarta.validation.constraints.NotBlank;

public record GoogleAuthRequest(
        @NotBlank(message = "Google ID token is required.")
        String idToken,
        RoleType role) {
}
