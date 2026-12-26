package com.mvp.jobportal.company.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.common.util.SecurityUtils;
import com.mvp.jobportal.company.dto.CompanyRecruiterResponse;
import com.mvp.jobportal.company.dto.CompanyResponse;
import com.mvp.jobportal.company.dto.CreateCompanyRequest;
import com.mvp.jobportal.company.dto.UpdateCompanyRequest;
import com.mvp.jobportal.company.service.CompanyService;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@PreAuthorize("hasRole('RECRUITER')")
@RequestMapping("/api/companies")
@Tag(name = "Company")
@RequiredArgsConstructor
public class CompanyController {
    private final CompanyService companyService;

    @PatchMapping("/me")
    public ResponseEntity<ApiResponse<Void>> updateCompany(@Valid @RequestBody UpdateCompanyRequest request) {
        UUID creatorId = SecurityUtils.getAuthenticatedUserId();
        companyService.updateCompany(creatorId, request);
        return ResponseEntity.ok(ApiResponse.success("Company Updated Successfully.", null));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<CompanyResponse>> getCompany() {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        CompanyResponse companyResponse = companyService.getCompanyByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Company Fetched Successfully.", companyResponse));
    }

    @PostMapping("/me")
    public ResponseEntity<ApiResponse<Void>> createCompany(@Valid @RequestBody CreateCompanyRequest request) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        companyService.createCompany(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Company Created Successfully.", null));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<CompanyResponse>>> searchCompanies(@RequestParam("q") String query) {
        List<CompanyResponse> companies = companyService.searchCompanies(query);
        return ResponseEntity.ok(ApiResponse.success("Companies Fetched Successfully.", companies));
    }

    @PostMapping("/{companyId}/join")
    public ResponseEntity<ApiResponse<Void>> joinCompany(@PathVariable UUID companyId) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        companyService.joinCompany(userId, companyId);
        return ResponseEntity.ok(ApiResponse.success(
                "Join request submitted. Your status is on hold until your company admin approves you.", null));
    }

    @GetMapping("/me/recruiters")
    public ResponseEntity<ApiResponse<List<CompanyRecruiterResponse>>> getCompanyRecruiters() {
        UUID adminUserId = SecurityUtils.getAuthenticatedUserId();
        List<CompanyRecruiterResponse> recruiters = companyService.getCompanyRecruiters(adminUserId);
        return ResponseEntity.ok(ApiResponse.success("Company recruiters fetched successfully.", recruiters));
    }

    @PatchMapping("/me/recruiters/{recruiterUserId}/approve")
    public ResponseEntity<ApiResponse<Void>> approveRecruiter(@PathVariable UUID recruiterUserId) {
        UUID adminUserId = SecurityUtils.getAuthenticatedUserId();
        companyService.approveRecruiter(adminUserId, recruiterUserId);
        return ResponseEntity.ok(ApiResponse.success("Recruiter approved successfully.", null));
    }

    @DeleteMapping("/me/recruiters/{recruiterUserId}")
    public ResponseEntity<ApiResponse<Void>> removeRecruiter(@PathVariable UUID recruiterUserId) {
        UUID adminUserId = SecurityUtils.getAuthenticatedUserId();
        companyService.removeRecruiter(adminUserId, recruiterUserId);
        return ResponseEntity.ok(ApiResponse.success("Recruiter removed from company successfully.", null));
    }

    @DeleteMapping("/me")
    public ResponseEntity<ApiResponse<Void>> deleteCompany() {
        UUID adminUserId = SecurityUtils.getAuthenticatedUserId();
        companyService.deleteCompany(adminUserId);
        return ResponseEntity.ok(ApiResponse.success("Company deleted successfully.", null));
    }

    @PostMapping("/me/leave")
    public ResponseEntity<ApiResponse<Void>> leaveCompany() {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        companyService.leaveCompany(userId);
        return ResponseEntity.ok(ApiResponse.success("You have left the company successfully.", null));
    }

}
