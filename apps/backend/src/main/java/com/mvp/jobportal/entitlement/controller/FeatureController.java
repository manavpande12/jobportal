package com.mvp.jobportal.entitlement.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mvp.jobportal.common.dto.ApiResponse;
import com.mvp.jobportal.entitlement.dto.FeatureDefinitionResponse;
import com.mvp.jobportal.entitlement.service.EntitlementService;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@Tag(name = "Feature Entitlement Services")
@RestController
@RequestMapping("/api/features")
@RequiredArgsConstructor
public class FeatureController {

    private final EntitlementService entitlementService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<ApiResponse<List<FeatureDefinitionResponse>>> getAvailableFeatures() {
        return ResponseEntity.ok(
                ApiResponse.success("Available features fetched successfully.", entitlementService.getAvailableFeatures()));
    }
}
