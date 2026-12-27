package com.mvp.jobxpa.admin.dto;

import com.mvp.jobxpa.company.enums.CompanyStatus;

import lombok.Builder;

@Builder
public record CompanyFilterRequest(
        String search,
        CompanyStatus status,
        Boolean deleted) {

}
