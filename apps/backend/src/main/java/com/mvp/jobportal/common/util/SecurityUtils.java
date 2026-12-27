package com.mvp.jobportal.common.util;

import com.mvp.jobportal.common.enums.ErrorCode;
import com.mvp.jobportal.common.exception.UnauthorizedException;
import com.mvp.jobportal.common.security.CustomUserDetails;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.Optional;
import java.util.Set;
import java.util.UUID;

public class SecurityUtils {

    private SecurityUtils() {
    }

    public static UUID getAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()
                || authentication.getPrincipal().equals("anonymousUser")) {
            throw new UnauthorizedException("User not authenticated.", ErrorCode.USER_NOT_AUTHENTICATED);
        }

        Object principal = authentication.getPrincipal();

        if (principal instanceof CustomUserDetails userDetails) {
            return userDetails.getId();
        }

        throw new UnauthorizedException("User not authenticated.", ErrorCode.USER_NOT_AUTHENTICATED);
    }

    public static Optional<UUID> getOptionalAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            return Optional.empty();
        }

        if (authentication.getPrincipal() instanceof CustomUserDetails userDetails) {
            return Optional.of(userDetails.getId());
        }

        return Optional.empty();
    }

    public static boolean hasAnyRole(String... roles) {
        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            return false;
        }

        Set<String> allowed = Set.of(roles);
        return authentication.getAuthorities().stream()
                .anyMatch(authority -> allowed.contains(authority.getAuthority()));
    }
}