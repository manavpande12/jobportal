package com.mvp.jobxpa.jobseeker.service;

import java.util.UUID;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.JobSeekerPublicProfileResponse;
import com.mvp.jobxpa.jobseeker.dto.UpdateJobSeekerProfileRequest;
import com.mvp.jobxpa.user.entity.User;

public interface JobSeekerProfileService {

    JobSeekerProfileResponse getByUserId(UUID userId);

    JobSeekerPublicProfileResponse getJobSeekerPublicProfileById(UUID id);

    void update(UUID userId, UpdateJobSeekerProfileRequest request);

    void create(User user);

}
