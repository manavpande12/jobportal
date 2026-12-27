package com.mvp.jobxpa.company.service;

import java.util.List;
import java.util.UUID;

import com.mvp.jobxpa.company.dto.CompanyRecruiterResponse;
import com.mvp.jobxpa.company.dto.CreateCompanyRequest;
import com.mvp.jobxpa.company.dto.UpdateCompanyRequest;
import com.mvp.jobxpa.company.dto.CompanyResponse;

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
