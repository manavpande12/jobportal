package com.mvp.jobxpa.jobs.dto;

import java.util.List;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;

public record JobSearchRequest(
        @Size(max = 100, message = "Search query is too long.") String title,
        @Size(max = 20, message = "Too many skills selected.") List<Long> skillIds,
        @Min(0) @Max(200) Integer page,
        @Min(1) @Max(50) Integer size) {
}