package com.mvp.jobportal.admin.controller;

import java.util.List;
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

import com.mvp.jobportal.admin.dto.CompanyDeletionRequest;
import com.mvp.jobportal.admin.dto.CompanyFilterRequest;
import com.mvp.jobportal.admin.dto.CompanyInfoResponse;
import com.mvp.jobportal.admin.dto.CompanyStatResponse;
import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.admin.service.AdminService;
import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.company.dto.CompanyRecruiterResponse;
import com.mvp.jobportal.company.enums.CompanyStatus;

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

    @GetMapping("/companies")
    public ResponseEntity<ApiResponse<PageResponse<CompanyInfoResponse>>> getAllCompany(
            @ModelAttribute CompanyFilterRequest req,
            Pageable pageable) {
        PageResponse<CompanyInfoResponse> res = adminService.getAllCompany(pageable, req);
        return ResponseEntity.ok(ApiResponse.success("Companies fetched successfully.", res));
    }

    @GetMapping("/companies/stats")
    public ResponseEntity<ApiResponse<CompanyStatResponse>> getCompanyStats() {
        CompanyStatResponse res = adminService.getCompanyStats();
        return ResponseEntity.ok(ApiResponse.success("Company stats fetched successfully.", res));
    }

    @GetMapping("/companies/{id}/recruiters")
    public ResponseEntity<ApiResponse<List<CompanyRecruiterResponse>>> getCompanyRecruiters(
            @PathVariable UUID id) {
        List<CompanyRecruiterResponse> res = adminService.getCompanyRecruiters(id);
        return ResponseEntity.ok(ApiResponse.success("Company recruiters fetched successfully.", res));
    }

    @PatchMapping("/companies/{companyId}/recruiters/{recruiterUserId}/make-admin")
    public ResponseEntity<ApiResponse<Void>> makeCompanyAdmin(
            @PathVariable UUID companyId,
            @PathVariable UUID recruiterUserId) {
        adminService.makeCompanyAdmin(companyId, recruiterUserId);
        return ResponseEntity.ok(ApiResponse.success("Recruiter assigned as company admin successfully.", null));
    }

    @PatchMapping("/companies/{id}/delete")
    public ResponseEntity<ApiResponse<Void>> updateCompanyDeletionStatus(
            @PathVariable UUID id,
            @RequestBody CompanyDeletionRequest request) {
        adminService.updateCompanyDeletionStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success("Company deletion status updated successfully.", null));
    }

    @PatchMapping("/companies/{id}/status")
    public ResponseEntity<ApiResponse<Void>> updateCompanyStatus(
            @PathVariable UUID id,
            @RequestBody CompanyStatus status) {
        adminService.updateCompanyStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Company status updated successfully.", null));
    }
}
