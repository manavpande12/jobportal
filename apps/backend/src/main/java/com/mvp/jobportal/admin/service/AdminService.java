package com.mvp.jobportal.admin.service;

import java.util.UUID;

import org.springframework.data.domain.Pageable;

import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.common.dto.PageResponse;

public interface AdminService {
    PageResponse<UserInfoResponse> getAllUsers(Pageable pageable, UserFilterRequest request);

    UserStatResponse getUserStats();

    void updateUserDeletionStatus(UUID id, UserDeletionRequest request);

}