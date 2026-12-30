package com.mvp.jobxpa.auth.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.auth.dto.AuthPayload;
import com.mvp.jobxpa.auth.dto.ForgotPasswordRequest;
import com.mvp.jobxpa.auth.dto.GoogleAuthRequest;
import com.mvp.jobxpa.auth.dto.LoginRequest;
import com.mvp.jobxpa.auth.dto.RegisterRequest;
import com.mvp.jobxpa.refreshtoken.dto.SessionResponse;

import jakarta.servlet.http.HttpServletRequest;

public interface AuthService {
    void register(RegisterRequest request);

    AuthPayload login(LoginRequest loginRequest, HttpServletRequest request);

    AuthPayload loginWithGoogle(GoogleAuthRequest request, HttpServletRequest httpRequest);

    void forgetPassword(ForgotPasswordRequest request);

    void logout(HttpServletRequest request);

    AuthPayload refreshToken(HttpServletRequest request);

    List<SessionResponse> getActiveSessions(UUID userId, HttpServletRequest request);

    void revokeSession(UUID userId, String sessionId);

    void revokeOtherSessions(UUID userId, HttpServletRequest request);
}
