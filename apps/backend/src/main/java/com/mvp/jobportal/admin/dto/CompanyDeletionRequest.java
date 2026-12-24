package com.mvp.jobportal.admin.dto;

import lombok.Builder;

@Builder
public record CompanyDeletionRequest(
        boolean deleted) {

}
