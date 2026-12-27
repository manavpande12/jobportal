package com.mvp.jobportal.refreshtoken.service.impl;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.common.enums.ErrorCode;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.common.exception.UnauthorizedException;
import com.mvp.jobportal.refreshtoken.dto.CreateRefreshTokenRequest;
import com.mvp.jobportal.refreshtoken.dto.DeviceMetaData;
import com.mvp.jobportal.refreshtoken.dto.SessionResponse;
import com.mvp.jobportal.refreshtoken.entity.RefreshToken;
import com.mvp.jobportal.refreshtoken.mapper.RefreshTokenMapper;
import com.mvp.jobportal.refreshtoken.repository.RefreshTokenRepository;
import com.mvp.jobportal.refreshtoken.service.RefreshTokenService;
import com.mvp.jobportal.refreshtoken.utils.DeviceUtils;
import com.mvp.jobportal.user.entity.User;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RefreshTokenServiceImpl implements RefreshTokenService {
    private final RefreshTokenRepository refreshTokenRepository;
    private final RefreshTokenMapper refreshTokenMapper;

    @Override
    public String generateRefreshToken() {
        return UUID.randomUUID().toString();
    }

    @Override
    @Transactional
    public RefreshToken createRefreshToken(User user, HttpServletRequest request, String refreshTokenValue,
            String sessionId) {
        String userAgent = request.getHeader("User-Agent");
        String browserHint = request.getHeader("X-Browser-Name");
        String ipAddress = request.getHeader("X-Forwarded-For");
        if (ipAddress == null || ipAddress.isBlank()) {
            ipAddress = request.getRemoteAddr();
        } else if (ipAddress.contains(",")) {
            ipAddress = ipAddress.split(",")[0].trim();
        }
        if ("0:0:0:0:0:0:0:1".equals(ipAddress) || "::1".equals(ipAddress)) {
            ipAddress = "127.0.0.1";
        }
        DeviceMetaData device = DeviceUtils.extract(userAgent, browserHint);
        CreateRefreshTokenRequest createRefreshTokenRequest = CreateRefreshTokenRequest.builder()
                .token(refreshTokenValue)
                .user(user)
                .userAgent(userAgent)
                .ipAddress(ipAddress)
                .sessionId(sessionId)
                .device(device)
                .expiryDate(LocalDateTime.now().plusDays(30))
                .build();

        RefreshToken refreshToken = refreshTokenMapper.toEntity(createRefreshTokenRequest);
        refreshToken.setLastUsedAt(LocalDateTime.now());
        return refreshTokenRepository.save(refreshToken);
    }

    @Override
    public RefreshToken validateRefreshToken(String token) {

        RefreshToken refreshToken = refreshTokenRepository
                .findByToken(token)
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token", ErrorCode.REFRESH_TOKEN_EXPIRED));

        if (refreshToken.isRevoked()) {
            throw new UnauthorizedException("Refresh token revoked", ErrorCode.REFRESH_TOKEN_EXPIRED);
        }

        if (refreshToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new UnauthorizedException("Refresh token expired", ErrorCode.REFRESH_TOKEN_EXPIRED);
        }

        return refreshToken;
    }

    @Override
    @Transactional
    public void revokeRefreshToken(RefreshToken refreshToken) {
        refreshToken.setRevoked(true);
        refreshToken.setLastUsedAt(LocalDateTime.now());
        refreshTokenRepository.save(refreshToken);
    }

    @Override
    @Transactional
    public void revokeAllUserTokens(UUID userId) {
        List<RefreshToken> tokens = refreshTokenRepository.findAllByUserIdAndRevokedFalse(userId);
        tokens.forEach(token -> token.setRevoked(true));
        refreshTokenRepository.saveAll(tokens);
    }

    @Transactional
    @Override
    public void revokeSession(String sessionId) {
        List<RefreshToken> tokens = refreshTokenRepository.findAllBySessionIdAndRevokedFalse(sessionId);
        tokens.forEach(token -> token.setRevoked(true));
        refreshTokenRepository.saveAll(tokens);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SessionResponse> getActiveSessions(UUID userId, String currentSessionId) {
        LocalDateTime now = LocalDateTime.now();
        List<RefreshToken> activeTokens = refreshTokenRepository.findAllByUserIdAndRevokedFalse(userId)
                .stream()
                .filter(rt -> rt.getExpiryDate() != null && rt.getExpiryDate().isAfter(now))
                .sorted(Comparator.comparing(
                        rt -> rt.getLastUsedAt() != null ? rt.getLastUsedAt() : rt.getCreatedAt(),
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .toList();

        // Deduplicate by sessionId keeping the most recently used token per session
        Map<String, RefreshToken> bySession = new LinkedHashMap<>();
        for (RefreshToken rt : activeTokens) {
            String key = rt.getSessionId() != null ? rt.getSessionId() : String.valueOf(rt.getId());
            bySession.putIfAbsent(key, rt);
        }

        return bySession.values().stream()
                .map(rt -> SessionResponse.builder()
                        .sessionId(rt.getSessionId())
                        .browser(rt.getBrowser())
                        .operatingSystem(rt.getOperatingSystem())
                        .deviceName(rt.getDeviceName())
                        .deviceType(rt.getDeviceType())
                        .ipAddress(rt.getIpAddress())
                        .createdAt(rt.getCreatedAt())
                        .lastUsedAt(rt.getLastUsedAt() != null ? rt.getLastUsedAt() : rt.getCreatedAt())
                        .expiryDate(rt.getExpiryDate())
                        .current(currentSessionId != null && currentSessionId.equals(rt.getSessionId()))
                        .build())
                .sorted(Comparator.comparing(SessionResponse::current).reversed())
                .toList();
    }

    @Override
    @Transactional
    public void revokeUserSession(UUID userId, String sessionId) {
        List<RefreshToken> tokens = refreshTokenRepository
                .findAllByUserIdAndSessionIdAndRevokedFalse(userId, sessionId);
        if (tokens.isEmpty()) {
            throw new ResourceNotFoundException("Session not found or already revoked.");
        }
        tokens.forEach(token -> token.setRevoked(true));
        refreshTokenRepository.saveAll(tokens);
    }

    @Override
    @Transactional
    public void revokeOtherSessions(UUID userId, String currentSessionId) {
        List<RefreshToken> tokens = refreshTokenRepository.findAllByUserIdAndRevokedFalse(userId)
                .stream()
                .filter(rt -> currentSessionId == null || !currentSessionId.equals(rt.getSessionId()))
                .toList();
        tokens.forEach(token -> token.setRevoked(true));
        refreshTokenRepository.saveAll(tokens);
    }

}
