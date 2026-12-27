package com.mvp.jobportal.auth.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobportal.auth.dto.AuthPayload;
import com.mvp.jobportal.auth.dto.ForgotPasswordRequest;
import com.mvp.jobportal.auth.dto.LoginRequest;
import com.mvp.jobportal.auth.dto.RegisterRequest;
import com.mvp.jobportal.refreshtoken.dto.SessionResponse;

import jakarta.servlet.http.HttpServletRequest;

public interface AuthService {
    void register(RegisterRequest request);

    AuthPayload login(LoginRequest loginRequest, HttpServletRequest request);

    void forgetPassword(ForgotPasswordRequest request);

    void logout(HttpServletRequest request);

    AuthPayload refreshToken(HttpServletRequest request);

    List<SessionResponse> getActiveSessions(UUID userId, HttpServletRequest request);

    void revokeSession(UUID userId, String sessionId);

    void revokeOtherSessions(UUID userId, HttpServletRequest request);
}
