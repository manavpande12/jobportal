package com.mvp.jobxpa.auth.service.impl;

import com.mvp.jobxpa.auth.dto.AuthPayload;
import com.mvp.jobxpa.auth.dto.ForgotPasswordRequest;
import com.mvp.jobxpa.auth.dto.GoogleAuthRequest;
import com.mvp.jobxpa.auth.dto.LoginRequest;
import com.mvp.jobxpa.auth.dto.RegisterRequest;
import com.mvp.jobxpa.auth.service.AuthService;
import com.mvp.jobxpa.auth.service.GoogleTokenVerifier;
import com.mvp.jobxpa.common.enums.ErrorCode;
import com.mvp.jobxpa.common.exception.ForbiddenException;
import com.mvp.jobxpa.common.exception.UnauthorizedException;
import com.mvp.jobxpa.common.security.jwt.JwtService;
import com.mvp.jobxpa.jobseeker.service.JobSeekerProfileService;
import com.mvp.jobxpa.otp.dto.InValidateOtpRequest;
import com.mvp.jobxpa.otp.service.OtpService;
import com.mvp.jobxpa.recruiter.service.RecruiterProfileService;
import com.mvp.jobxpa.refreshtoken.dto.SessionResponse;
import com.mvp.jobxpa.refreshtoken.entity.RefreshToken;
import com.mvp.jobxpa.refreshtoken.repository.RefreshTokenRepository;
import com.mvp.jobxpa.refreshtoken.service.RefreshTokenService;
import com.mvp.jobxpa.user.dto.CreateUserRequest;
import com.mvp.jobxpa.user.dto.UpdatePasswordRequest;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.enums.RoleType;
import com.mvp.jobxpa.user.repository.UserRepository;
import com.mvp.jobxpa.user.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final UserService userService;
    private final JwtService jwtService;
    private final OtpService otpService;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JobSeekerProfileService jobSeekerProfileService;
    private final RecruiterProfileService recruiterProfileService;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenService refreshTokenService;
    private final GoogleTokenVerifier googleTokenVerifier;

    @Transactional
    @Override
    public void register(RegisterRequest request) {
        InValidateOtpRequest inValidateOtpRequest = InValidateOtpRequest.builder().email(request.email()).build();
        otpService.inValidateOtp(inValidateOtpRequest);

        CreateUserRequest createUserRequest = CreateUserRequest.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .email(request.email())
                .password(request.password())
                .role(request.role())
                .build();
        User user = userService.create(createUserRequest);

        if (request.role() == RoleType.ROLE_JOB_SEEKER) {
            jobSeekerProfileService.create(user);
        }

        if (request.role() == RoleType.ROLE_RECRUITER) {
            recruiterProfileService.create(user);
        }
    }

    @Transactional
    @Override
    public AuthPayload login(LoginRequest loginRequest, HttpServletRequest request) {
        String email = loginRequest.email().trim().toLowerCase();
        User user = userRepository
                .findByEmail(email)
                .orElseThrow(
                        () -> new UnauthorizedException("Invalid email or password.", ErrorCode.INVALID_CREDENTIALS));

        if (!passwordEncoder.matches(loginRequest.password(), user.getPassword())) {
            throw new UnauthorizedException("Invalid email or password.", ErrorCode.INVALID_CREDENTIALS);
        }
        if (user.isDeleted()) {
            throw new ForbiddenException("Account is deleted or suspended.");
        }

        String sessionId = UUID.randomUUID().toString();
        String accessToken = jwtService.generateAccessToken(user, sessionId);
        String refreshTokenValue = refreshTokenService.generateRefreshToken();
        refreshTokenService.createRefreshToken(user, request, refreshTokenValue, sessionId);
        return new AuthPayload(accessToken, refreshTokenValue);
    }

    @Transactional
    @Override
    public AuthPayload loginWithGoogle(GoogleAuthRequest googleRequest, HttpServletRequest request) {
        GoogleTokenVerifier.GoogleUserInfo googleUser = googleTokenVerifier.verify(googleRequest.idToken());

        User user = userRepository.findByEmail(googleUser.email()).orElse(null);

        if (user == null) {
            RoleType targetRole = googleRequest.role() == RoleType.ROLE_RECRUITER
                    ? RoleType.ROLE_RECRUITER
                    : RoleType.ROLE_JOB_SEEKER;

            CreateUserRequest createUserRequest = CreateUserRequest.builder()
                    .firstName(googleUser.firstName())
                    .lastName(googleUser.lastName())
                    .email(googleUser.email())
                    .password(UUID.randomUUID().toString() + "Aa1!")
                    .role(targetRole)
                    .build();
            user = userService.create(createUserRequest);

            if (googleUser.pictureUrl() != null && !googleUser.pictureUrl().isBlank()) {
                user.setProfilePictureUrl(googleUser.pictureUrl().trim());
                user = userRepository.save(user);
            }

            if (targetRole == RoleType.ROLE_JOB_SEEKER) {
                jobSeekerProfileService.create(user);
            } else {
                recruiterProfileService.create(user);
            }
        } else {
            if (user.isDeleted()) {
                throw new ForbiddenException("Account is deleted or suspended.");
            }
            if (googleUser.pictureUrl() != null
                    && !googleUser.pictureUrl().isBlank()
                    && !googleUser.pictureUrl().trim().equals(user.getProfilePictureUrl())) {
                user.setProfilePictureUrl(googleUser.pictureUrl().trim());
                user = userRepository.save(user);
            }
        }

        String sessionId = UUID.randomUUID().toString();
        String accessToken = jwtService.generateAccessToken(user, sessionId);
        String refreshTokenValue = refreshTokenService.generateRefreshToken();
        refreshTokenService.createRefreshToken(user, request, refreshTokenValue, sessionId);
        return new AuthPayload(accessToken, refreshTokenValue);
    }

    @Transactional
    @Override
    public void forgetPassword(ForgotPasswordRequest request) {
        String email = request.email().trim().toLowerCase();
        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid email, user not found.",
                        ErrorCode.INVALID_CREDENTIALS));

        if (user.isDeleted()) {
            throw new ForbiddenException("Account is deleted or suspended.");
        }

        InValidateOtpRequest inValidateOtpRequest = InValidateOtpRequest.builder().email(request.email()).build();
        otpService.inValidateOtp(inValidateOtpRequest);

        UpdatePasswordRequest updatePasswordRequest = UpdatePasswordRequest.builder()
                .password(request.newPassword())
                .build();
        userService.updatePassword(user.getId(), updatePasswordRequest);

        refreshTokenRepository.deleteByUser(user);
    }

    @Transactional
    @Override
    public void logout(HttpServletRequest request) {
        String refreshTokenValue = jwtService.extractTokenFromCookies(request, "refreshToken");
        if (refreshTokenValue == null || refreshTokenValue.isBlank()) {
            return;
        }
        refreshTokenRepository.findByToken(refreshTokenValue)
                .ifPresent(rt -> refreshTokenService.revokeSession(rt.getSessionId()));
    }

    @Transactional
    @Override
    public AuthPayload refreshToken(HttpServletRequest request) {
        String refreshTokenValue = jwtService.extractTokenFromCookies(request, "refreshToken");
        if (refreshTokenValue == null || refreshTokenValue.isBlank()) {
            throw new UnauthorizedException("Refresh token missing", ErrorCode.REFRESH_TOKEN_EXPIRED);
        }

        RefreshToken refreshToken = refreshTokenService.validateRefreshToken(refreshTokenValue);
        User user = refreshToken.getUser();

        if (user.isDeleted()) {
            refreshTokenService.revokeSession(refreshToken.getSessionId());
            throw new ForbiddenException("Account is deleted or suspended.");
        }

        String sessionId = refreshToken.getSessionId();
        refreshTokenService.revokeRefreshToken(refreshToken);

        String newRefreshTokenValue = refreshTokenService.generateRefreshToken();
        String newAccessToken = jwtService.generateAccessToken(user, sessionId);
        refreshTokenService.createRefreshToken(user, request, newRefreshTokenValue, sessionId);

        return new AuthPayload(newAccessToken, newRefreshTokenValue);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SessionResponse> getActiveSessions(UUID userId, HttpServletRequest request) {
        String currentSessionId = extractCurrentSessionId(request);
        return refreshTokenService.getActiveSessions(userId, currentSessionId);
    }

    @Override
    @Transactional
    public void revokeSession(UUID userId, String sessionId) {
        refreshTokenService.revokeUserSession(userId, sessionId);
    }

    @Override
    @Transactional
    public void revokeOtherSessions(UUID userId, HttpServletRequest request) {
        String currentSessionId = extractCurrentSessionId(request);
        refreshTokenService.revokeOtherSessions(userId, currentSessionId);
    }

    private String extractCurrentSessionId(HttpServletRequest request) {
        String token = jwtService.extractTokenFromCookies(request, "refreshToken");
        if (token == null || token.isBlank()) {
            return null;
        }
        return refreshTokenRepository.findByToken(token)
                .map(RefreshToken::getSessionId)
                .orElse(null);
    }

}
