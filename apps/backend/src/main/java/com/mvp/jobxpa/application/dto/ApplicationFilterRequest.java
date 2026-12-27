package com.mvp.jobxpa.application.dto;

import com.mvp.jobxpa.application.enums.ApplicationStatus;

public record ApplicationFilterRequest(
        String search,
        ApplicationStatus status,
        Integer minSkillMatch,
        Boolean featuredOnly,
        Integer appliedWithinDays) {
}
