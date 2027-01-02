package com.mvp.jobxpa.storage.dto;

import lombok.Builder;

@Builder
public record ResumeUploadResponse(
        String resumeUrl) {
}
