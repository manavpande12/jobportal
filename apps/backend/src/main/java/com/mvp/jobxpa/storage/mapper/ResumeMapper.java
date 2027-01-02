package com.mvp.jobxpa.storage.mapper;

import org.springframework.stereotype.Component;

import com.mvp.jobxpa.storage.dto.ResumeUploadResponse;

@Component
public class ResumeMapper {

    public ResumeUploadResponse toUploadResponse(String resumeUrl) {
        return ResumeUploadResponse.builder()
                .resumeUrl(resumeUrl != null ? resumeUrl : "")
                .build();
    }
}
