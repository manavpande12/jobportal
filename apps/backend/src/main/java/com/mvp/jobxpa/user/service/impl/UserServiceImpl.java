package com.mvp.jobxpa.user.service.impl;

import com.mvp.jobxpa.common.exception.BadRequestException;
import com.mvp.jobxpa.common.exception.ConflictException;
import com.mvp.jobxpa.common.exception.ForbiddenException;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.common.util.SecurityUtils;
import com.mvp.jobxpa.refreshtoken.repository.RefreshTokenRepository;
import com.mvp.jobxpa.user.dto.ChangePasswordRequest;
import com.mvp.jobxpa.user.dto.CreateUserRequest;
import com.mvp.jobxpa.user.dto.UpdatePasswordRequest;
import com.mvp.jobxpa.user.dto.UpdateUserRequest;
import com.mvp.jobxpa.user.dto.UserResponse;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.enums.RoleType;
import com.mvp.jobxpa.user.mapper.UserMapper;
import com.mvp.jobxpa.user.repository.UserRepository;
import com.mvp.jobxpa.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenRepository refreshTokenRepository;
    private final UserMapper userMapper;

    @Transactional
    @Override
    public void changePassword(UUID userId, ChangePasswordRequest request) {

        User user = userRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (user.getRole() == RoleType.ROLE_ADMIN) {
            throw new ForbiddenException("Admin password cannot be changed from settings.");
        }

        if (!passwordEncoder.matches(request.currentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is wrong.");
        }

        if (passwordEncoder.matches(request.newPassword(), user.getPassword())) {
            throw new BadRequestException("New password must be different from current password.");
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));

        refreshTokenRepository.deleteByUser(user); // invalidate sessions
    }

    @Transactional
    @Override
    public void deleteOwnAccount(UUID userId) {
        User user = userRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (user.getRole() == RoleType.ROLE_ADMIN) {
            throw new ForbiddenException("Admin accounts cannot be deleted from settings.");
        }

        user.setDeleted(true);
        userRepository.save(user);
        refreshTokenRepository.deleteByUser(user);
    }

    @Override
    public UserResponse getById(UUID id) {
        User user = userRepository.findActiveUserById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return userMapper.toResponse(user);
    }

    @Transactional
    @Override
    public User create(CreateUserRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new ConflictException("Email already exists.");
        }
        if (request.role() == RoleType.ROLE_ADMIN) {
            throw new BadRequestException("role not found.");
        }
        User user = userMapper.toEntity(request);
        return userRepository.save(user);
    }

    @Transactional
    @Override
    public void update(UUID id, UpdateUserRequest request) {
        User user = userRepository.findActiveUserById(id).orElseThrow(
                () -> new ResourceNotFoundException("User not found."));
        userMapper.patchEntity(user, request);
        userRepository.save(user);
    }

    @Transactional
    @Override
    public void updatePassword(UUID id, UpdatePasswordRequest request) {
        User user = userRepository.findActiveUserById(id).orElseThrow(
                () -> new ResourceNotFoundException("User not found."));

        if (passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new BadRequestException("New password must be different from old password.");
        }
        user.setPassword(passwordEncoder.encode(request.password()));
        userRepository.save(user);
    }

    @Override
    public RoleType getRoleById(UUID id) {
        var userOpt = SecurityUtils.hasAnyRole("ROLE_ADMIN")
                ? userRepository.findById(id)
                : userRepository.findActiveUserById(id);
        User user = userOpt
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return user.getRole();
    }

    @Transactional
    @Override
    public User createAdmin(CreateUserRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            return userRepository.findByEmail(email)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        }
        User user = userMapper.toEntity(request);
        return userRepository.save(user);
    }

}
