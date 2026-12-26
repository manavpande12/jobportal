package com.mvp.jobportal.admin.dto;

import lombok.Builder;

@Builder
public record CompanyStatResponse(
        long totalCompanies,
        long activeCompanies,
        long pendingCompanies,
        long rejectedCompanies,
        long suspendedCompanies,
        long deletedCompanies) {
}
