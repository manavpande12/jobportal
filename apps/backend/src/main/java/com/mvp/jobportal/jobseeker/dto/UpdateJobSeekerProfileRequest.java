package com.mvp.jobportal.jobseeker.dto;

import java.util.Set;

import jakarta.validation.constraints.Size;

public record UpdateJobSeekerProfileRequest(

        @Size(min = 2, max = 15, message = "First name must be between 2 and 15 characters") String firstName,

        @Size(min = 2, max = 15, message = "Last name must be between 2 and 15 characters") String lastName,

        @Size(max = 500, message = "Resume URL must not exceed 500 characters") String resumeUrl,

        @Size(min = 10, max = 100, message = "Headline must not exceed 100 characters") String headline,

        @Size(min = 3, max = 20, message = "Cannot add more than 20 skills") Set<Long> skills) {
}
