package com.mvp.jobportal.company.service;

import java.util.List;

import com.mvp.jobportal.company.dto.CompanyPublicResponse;
import com.mvp.jobportal.jobs.dto.JobResponse;

public interface CompanyPublicService {

    CompanyPublicResponse getPublicCompanyBySlug(String slug);

    List<JobResponse> getActiveCompanyJobs(String slug);
}
