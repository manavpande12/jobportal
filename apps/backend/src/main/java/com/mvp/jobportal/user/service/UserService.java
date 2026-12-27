package com.mvp.jobportal.user.service;

import java.util.UUID;
import com.mvp.jobportal.user.dto.ChangePasswordRequest;
import com.mvp.jobportal.user.dto.CreateUserRequest;
import com.mvp.jobportal.user.dto.UpdatePasswordRequest;
import com.mvp.jobportal.user.dto.UpdateUserRequest;
import com.mvp.jobportal.user.dto.UserResponse;
import com.mvp.jobportal.user.entity.User;
import com.mvp.jobportal.user.enums.RoleType;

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