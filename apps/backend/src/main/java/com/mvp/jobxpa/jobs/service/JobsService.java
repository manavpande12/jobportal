package com.mvp.jobxpa.jobs.service;

import java.util.UUID;

import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.jobs.dto.JobResponse;
import com.mvp.jobxpa.jobs.dto.JobSearchRequest;

public interface JobsService {

    PageResponse<JobResponse> searchJobs(JobSearchRequest request);

    JobResponse getJobById(UUID id);
}