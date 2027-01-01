package com.mvp.jobxpa.storage.service;

import java.util.UUID;

import org.springframework.web.multipart.MultipartFile;

import com.mvp.jobxpa.storage.dto.ResumeUploadResponse;

public interface ResumeService {

    ResumeUploadResponse uploadMyResume(UUID userId, MultipartFile file);

    void deleteMyResume(UUID userId);

    byte[] loadResumeFile(UUID userId);
}
