package com.mvp.jobxpa.admin.dto;

import lombok.Builder;

@Builder
public record CompanyDeletionRequest(
        boolean deleted) {

}
