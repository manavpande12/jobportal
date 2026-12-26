package com.mvp.jobportal.company.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobportal.company.dto.CompanyRecruiterResponse;
import com.mvp.jobportal.company.dto.CreateCompanyRequest;
import com.mvp.jobportal.company.dto.UpdateCompanyRequest;
import com.mvp.jobportal.company.dto.CompanyResponse;

public interface CompanyService {

    CompanyResponse getCompanyByUserId(UUID userId);

    void updateCompany(UUID creatorId, UpdateCompanyRequest request);

    void createCompany(UUID userId, CreateCompanyRequest request);

    List<CompanyResponse> searchCompanies(String query);

    void joinCompany(UUID userId, UUID companyId);

    List<CompanyRecruiterResponse> getCompanyRecruiters(UUID adminUserId);

    void approveRecruiter(UUID adminUserId, UUID recruiterUserId);

    void removeRecruiter(UUID adminUserId, UUID recruiterUserId);

    void deleteCompany(UUID adminUserId);

    void leaveCompany(UUID userId);
}
