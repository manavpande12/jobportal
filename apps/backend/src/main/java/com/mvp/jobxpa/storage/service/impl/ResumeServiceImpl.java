package com.mvp.jobxpa.storage.service.impl;

import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.jobseeker.entity.JobSeekerProfile;
import com.mvp.jobxpa.jobseeker.repository.JobSeekerProfileRepository;
import com.mvp.jobxpa.storage.dto.ResumeUploadResponse;
import com.mvp.jobxpa.storage.mapper.ResumeMapper;
import com.mvp.jobxpa.storage.service.ResumeService;
import com.mvp.jobxpa.storage.service.ResumeStorageService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ResumeServiceImpl implements ResumeService {

    private final ResumeStorageService resumeStorageService;
    private final JobSeekerProfileRepository jobSeekerProfileRepository;
    private final ResumeMapper resumeMapper;

    @Override
    @Transactional
    public ResumeUploadResponse uploadMyResume(UUID userId, MultipartFile file) {
        JobSeekerProfile profile = jobSeekerProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        String storageKey = resumeStorageService.uploadResume(userId, file);
        profile.setResumeUrl(storageKey);
        jobSeekerProfileRepository.save(profile);

        String viewUrl = resumeStorageService.resolveViewUrl(userId, storageKey);
        return resumeMapper.toUploadResponse(viewUrl);
    }

    @Override
    @Transactional
    public void deleteMyResume(UUID userId) {
        JobSeekerProfile profile = jobSeekerProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        resumeStorageService.deleteResume(userId, profile.getResumeUrl());
        profile.setResumeUrl(null);
        jobSeekerProfileRepository.save(profile);
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] loadResumeFile(UUID userId) {
        return resumeStorageService.loadLocalResume(userId);
    }
}
