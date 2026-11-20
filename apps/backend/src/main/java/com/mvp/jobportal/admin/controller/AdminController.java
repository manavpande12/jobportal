package com.mvp.jobportal.admin.controller;

import java.util.UUID;

import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.admin.service.AdminService;
import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.common.dto.PageResponse;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@Tag(name = "Admin Services")
@RestController
@RequestMapping("/api/admins")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {
    private final AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<PageResponse<UserInfoResponse>>> getAllUsers(
            @ModelAttribute UserFilterRequest req,
            Pageable pageable) {
        PageResponse<UserInfoResponse> res = adminService.getAllUsers(pageable, req);
        return ResponseEntity.ok(ApiResponse.success("User fetched successfully.", res));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<UserStatResponse>> getUserStats() {
        UserStatResponse res = adminService.getUserStats();
        return ResponseEntity.ok(ApiResponse.success("User Stats fetched successfully.", res));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<ApiResponse<Void>> updateUserDeletionStatus(
            @PathVariable UUID id,
            @RequestBody UserDeletionRequest request) {
        adminService.updateUserDeletionStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success("User status updated successfully.", null));
    }
}
