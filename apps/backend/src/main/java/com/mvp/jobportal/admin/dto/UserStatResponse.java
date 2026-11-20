package com.mvp.jobportal.admin.dto;

import lombok.Builder;

@Builder
public record UserStatResponse(long totalUsers, long jobseekers, long recruiters, long admins, long deletedUsers) {

}
