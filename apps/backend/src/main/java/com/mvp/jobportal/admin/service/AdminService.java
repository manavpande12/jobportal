package com.mvp.jobportal.admin.service;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Pageable;

import com.mvp.jobportal.admin.dto.CompanyDeletionRequest;
import com.mvp.jobportal.admin.dto.CompanyFilterRequest;
import com.mvp.jobportal.admin.dto.CompanyInfoResponse;
import com.mvp.jobportal.admin.dto.CompanyStatResponse;
import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.company.dto.CompanyRecruiterResponse;
import com.mvp.jobportal.company.enums.CompanyStatus;

public interface AdminService {
    PageResponse<UserInfoResponse> getAllUsers(Pageable pageable, UserFilterRequest request);

    UserStatResponse getUserStats();

    void updateUserDeletionStatus(UUID id, UserDeletionRequest request);

    PageResponse<CompanyInfoResponse> getAllCompany(Pageable pageable, CompanyFilterRequest request);

    CompanyStatResponse getCompanyStats();

    List<CompanyRecruiterResponse> getCompanyRecruiters(UUID companyId);

    void makeCompanyAdmin(UUID companyId, UUID recruiterUserId);

    void updateCompanyStatus(UUID companyId, CompanyStatus status);

    void updateCompanyDeletionStatus(UUID id, CompanyDeletionRequest request);

}