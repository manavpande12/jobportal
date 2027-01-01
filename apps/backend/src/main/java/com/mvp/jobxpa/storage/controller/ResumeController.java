package com.mvp.jobxpa.storage.controller;

import java.util.UUID;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.mvp.jobxpa.common.dto.ApiResponse;
import com.mvp.jobxpa.common.util.SecurityUtils;
import com.mvp.jobxpa.storage.dto.ResumeUploadResponse;
import com.mvp.jobxpa.storage.service.ResumeService;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@Tag(name = "Resume Storage")
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;

    @PreAuthorize("hasRole('JOB_SEEKER')")
    @PostMapping(value = "/me", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<ResumeUploadResponse>> uploadMyResume(
            @RequestParam("file") MultipartFile file) {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        ResumeUploadResponse response = resumeService.uploadMyResume(userId, file);
        return ResponseEntity.ok(ApiResponse.success("Resume uploaded successfully.", response));
    }

    @PreAuthorize("hasRole('JOB_SEEKER')")
    @DeleteMapping("/me")
    public ResponseEntity<ApiResponse<Void>> deleteMyResume() {
        UUID userId = SecurityUtils.getAuthenticatedUserId();
        resumeService.deleteMyResume(userId);
        return ResponseEntity.ok(ApiResponse.success("Resume removed successfully.", null));
    }

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/{userId}/file")
    public ResponseEntity<byte[]> viewLocalResume(@PathVariable UUID userId) {
        byte[] bytes = resumeService.loadResumeFile(userId);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.inline().filename("resume.pdf").build().toString())
                .body(bytes);
    }
}
