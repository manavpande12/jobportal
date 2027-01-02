package com.mvp.jobxpa.auth.controller;

import com.mvp.jobxpa.auth.dto.AuthPayload;
import com.mvp.jobxpa.auth.dto.ForgotPasswordRequest;
import com.mvp.jobxpa.auth.dto.GoogleAuthRequest;
import com.mvp.jobxpa.auth.dto.LoginRequest;
import com.mvp.jobxpa.auth.dto.RegisterRequest;
import com.mvp.jobxpa.auth.service.AuthService;
import com.mvp.jobxpa.common.dto.ApiResponse;
import com.mvp.jobxpa.common.dto.CookieOptions;
import com.mvp.jobxpa.common.security.jwt.JwtService;
import com.mvp.jobxpa.common.util.SecurityUtils;
import com.mvp.jobxpa.refreshtoken.dto.SessionResponse;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@Tag(name = "Authentication")
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final JwtService jwtService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<Void>> register(@Valid @RequestBody RegisterRequest request) {
        authService.register(request);
        return ResponseEntity.ok(ApiResponse.success("User register successfully.", null));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, String>>> login(@Valid @RequestBody LoginRequest loginRequest,
            HttpServletResponse response, HttpServletRequest request) {
        AuthPayload payload = authService.login(loginRequest, request);
        jwtService.addCookie(response, CookieOptions.accessToken(payload.accessToken(), 30));
        jwtService.addCookie(response, CookieOptions.refreshToken(payload.refreshToken(), 30));
        String role = jwtService.extractAllClaims(payload.accessToken()).get("role", String.class);
        return ResponseEntity.ok(ApiResponse.success("Login Successfully.", Map.of("role", role)));
    }

    @PostMapping("/google")
    public ResponseEntity<ApiResponse<Map<String, String>>> googleLogin(@Valid @RequestBody GoogleAuthRequest googleRequest,
            HttpServletResponse response, HttpServletRequest request) {
        AuthPayload payload = authService.loginWithGoogle(googleRequest, request);
        jwtService.addCookie(response, CookieOptions.accessToken(payload.accessToken(), 30));
        jwtService.addCookie(response, CookieOptions.refreshToken(payload.refreshToken(), 30));
        String role = jwtService.extractAllClaims(payload.accessToken()).get("role", String.class);
        return ResponseEntity.ok(ApiResponse.success("Login Successfully.", Map.of("role", role)));
    }

    @PutMapping("/forget-password")
    public ResponseEntity<ApiResponse<Void>> forgetPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        authService.forgetPassword(request);
        return ResponseEntity.ok(ApiResponse.success("Password reset successfully.", null));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(HttpServletRequest request, HttpServletResponse response) {
        authService.logout(request);
        jwtService.clearCookie(response, "refreshToken");
        jwtService.clearCookie(response, "accessToken");
        return ResponseEntity.ok(ApiResponse.success("Logged out successfully.", null));
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<Void>> refresh(HttpServletRequest request, HttpServletResponse response) {
        AuthPayload payload = authService.refreshToken(request);
        jwtService.clearCookie(response, "refreshToken");
        jwtService.clearCookie(response, "accessToken");
        jwtService.addCookie(response, CookieOptions.accessToken(payload.accessToken(), 30));
        jwtService.addCookie(response, CookieOptions.refreshToken(payload.refreshToken(), 30));
        return ResponseEntity.ok(ApiResponse.success("Token refreshed successfully.", null));
    }

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/sessions")
    public ResponseEntity<ApiResponse<List<SessionResponse>>> getActiveSessions(HttpServletRequest request) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        List<SessionResponse> sessions = authService.getActiveSessions(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Active sessions fetched successfully.", sessions));
    }

    @PreAuthorize("isAuthenticated()")
    @DeleteMapping("/sessions/others")
    public ResponseEntity<ApiResponse<Void>> revokeOtherSessions(HttpServletRequest request) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        authService.revokeOtherSessions(userId, request);
        return ResponseEntity.ok(ApiResponse.success("All other sessions revoked successfully.", null));
    }

    @PreAuthorize("isAuthenticated()")
    @DeleteMapping("/sessions/{sessionId}")
    public ResponseEntity<ApiResponse<Void>> revokeSession(@PathVariable String sessionId) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        authService.revokeSession(userId, sessionId);
        return ResponseEntity.ok(ApiResponse.success("Session revoked successfully.", null));
    }

}
