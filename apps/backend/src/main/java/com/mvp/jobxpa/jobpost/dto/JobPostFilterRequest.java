package com.mvp.jobxpa.jobpost.dto;

import com.mvp.jobxpa.common.dto.SortDirection;
import com.mvp.jobxpa.jobpost.enums.JobPostStatus;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

public record JobPostFilterRequest(
        JobPostStatus status,
        String search,
        String recruiterName,
        @Min(0) int page,
        @Min(1) @Max(100) int size,
        String sortBy,
        SortDirection direction) {
    public JobPostFilterRequest {
        if (sortBy == null || sortBy.isBlank()) {
            sortBy = "createdAt";
        }
        if (size == 0) {
            size = 10;
        }
    }
}
