package com.mvp.jobportal.application.dto;

import com.mvp.jobportal.application.enums.ApplicationStatus;

public record ApplicationFilterRequest(
        String search,
        ApplicationStatus status,
        Integer minSkillMatch,
        Boolean featuredOnly,
        Integer appliedWithinDays) {
}
