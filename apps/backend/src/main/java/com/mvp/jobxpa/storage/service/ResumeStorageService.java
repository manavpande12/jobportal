package com.mvp.jobxpa.storage.service;

import java.util.UUID;

import org.springframework.web.multipart.MultipartFile;

public interface ResumeStorageService {

    String uploadResume(UUID userId, MultipartFile file);

    String resolveViewUrl(UUID userId, String storageKey);

    byte[] loadLocalResume(UUID userId);

    void deleteResume(UUID userId, String storageKey);
}
