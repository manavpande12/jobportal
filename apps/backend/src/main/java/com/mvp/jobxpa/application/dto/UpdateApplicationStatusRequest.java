package com.mvp.jobxpa.application.dto;

import com.mvp.jobxpa.application.enums.ApplicationStatus;

public record UpdateApplicationStatusRequest(
        ApplicationStatus status) {
}