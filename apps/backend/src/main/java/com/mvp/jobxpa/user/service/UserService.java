package com.mvp.jobxpa.user.service;

import java.util.UUID;
import com.mvp.jobxpa.user.dto.ChangePasswordRequest;
import com.mvp.jobxpa.user.dto.CreateUserRequest;
import com.mvp.jobxpa.user.dto.UpdatePasswordRequest;
import com.mvp.jobxpa.user.dto.UpdateUserRequest;
import com.mvp.jobxpa.user.dto.UserResponse;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.enums.RoleType;

public interface UserService {
    UserResponse getById(UUID id);

    User create(CreateUserRequest request);

    User createAdmin(CreateUserRequest request);

    void update(UUID id, UpdateUserRequest request);

    void changePassword(UUID id, ChangePasswordRequest request);

    void deleteOwnAccount(UUID id);

    void updatePassword(UUID id, UpdatePasswordRequest request);

    RoleType getRoleById(UUID id);

}