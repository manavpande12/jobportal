package com.mvp.jobxpa.storage.service.impl;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.storage.service.ResumeStorageService;
import com.mvp.jobxpa.storage.util.ResumeFileValidator;

@Service
@ConditionalOnProperty(name = "app.storage.provider", havingValue = "local", matchIfMissing = true)
public class LocalResumeStorageService implements ResumeStorageService {

    private final Path baseDir;
    private final long maxBytes;

    public LocalResumeStorageService(
            @Value("${app.storage.local-dir:uploads}") String localDir,
            @Value("${app.storage.resume-max-bytes:512000}") long maxBytes) {
        this.baseDir = Path.of(localDir).toAbsolutePath().normalize();
        this.maxBytes = maxBytes;
    }

    @Override
    public String uploadResume(UUID userId, MultipartFile file) {
        ResumeFileValidator.validatePdf(file, maxBytes);
        String key = buildKey(userId);
        Path target = resolveSafePath(key);
        try {
            Files.createDirectories(target.getParent());
            Files.write(target, file.getBytes());
            return key;
        } catch (IOException e) {
            throw new IllegalStateException("Failed to save resume locally.", e);
        }
    }

    @Override
    public String resolveViewUrl(UUID userId, String storageKey) {
        if (storageKey == null || storageKey.isBlank()) {
            return null;
        }
        return "/api/resumes/" + userId + "/file";
    }

    @Override
    public byte[] loadLocalResume(UUID userId) {
        Path target = resolveSafePath(buildKey(userId));
        if (!Files.exists(target)) {
            throw new ResourceNotFoundException("Resume not found.");
        }
        try {
            return Files.readAllBytes(target);
        } catch (IOException e) {
            throw new IllegalStateException("Failed to read resume file.", e);
        }
    }

    @Override
    public void deleteResume(UUID userId, String storageKey) {
        if (storageKey == null || storageKey.isBlank()) {
            return;
        }
        Path target = resolveSafePath(buildKey(userId));
        try {
            Files.deleteIfExists(target);
        } catch (IOException e) {
            throw new IllegalStateException("Failed to delete local resume.", e);
        }
    }

    private String buildKey(UUID userId) {
        return "resumes/" + userId + "/resume.pdf";
    }

    private Path resolveSafePath(String key) {
        Path resolved = baseDir.resolve(key).normalize();
        if (!resolved.startsWith(baseDir)) {
            throw new IllegalArgumentException("Invalid resume path.");
        }
        return resolved;
    }
}
