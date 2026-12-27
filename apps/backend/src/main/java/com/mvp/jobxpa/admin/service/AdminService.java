package com.mvp.jobxpa.admin.service;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Pageable;

import com.mvp.jobxpa.admin.dto.CompanyDeletionRequest;
import com.mvp.jobxpa.admin.dto.CompanyFilterRequest;
import com.mvp.jobxpa.admin.dto.CompanyInfoResponse;
import com.mvp.jobxpa.admin.dto.CompanyStatResponse;
import com.mvp.jobxpa.admin.dto.UserDeletionRequest;
import com.mvp.jobxpa.admin.dto.UserFilterRequest;
import com.mvp.jobxpa.admin.dto.UserInfoResponse;
import com.mvp.jobxpa.admin.dto.UserStatResponse;
import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.company.dto.CompanyRecruiterResponse;
import com.mvp.jobxpa.company.enums.CompanyStatus;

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