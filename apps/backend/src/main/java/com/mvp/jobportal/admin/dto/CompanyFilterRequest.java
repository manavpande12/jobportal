package com.mvp.jobportal.admin.dto;

import com.mvp.jobportal.company.enums.CompanyStatus;

import lombok.Builder;

@Builder
public record CompanyFilterRequest(
        String search,
        CompanyStatus status,
        Boolean deleted) {

}
