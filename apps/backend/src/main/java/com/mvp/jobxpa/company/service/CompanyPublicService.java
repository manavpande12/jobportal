package com.mvp.jobxpa.company.service;

import java.util.List;

import com.mvp.jobxpa.company.dto.CompanyPublicResponse;
import com.mvp.jobxpa.jobs.dto.JobResponse;

public interface CompanyPublicService {

    CompanyPublicResponse getPublicCompanyBySlug(String slug);

    List<JobResponse> getActiveCompanyJobs(String slug);
}
