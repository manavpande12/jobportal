package com.mvp.jobxpa.auth.dto;

public record AuthPayload(
                String accessToken,
                String refreshToken) {
}