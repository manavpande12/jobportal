package com.mvp.jobxpa.storage.service.impl;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.storage.service.ResumeStorageService;
import com.mvp.jobxpa.storage.util.ResumeFileValidator;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@ConditionalOnProperty(name = "app.storage.provider", havingValue = "supabase")
public class SupabaseResumeStorageService implements ResumeStorageService {

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;
    private final String supabaseUrl;
    private final String serviceRoleKey;
    private final String bucket;
    private final long maxBytes;
    private final long signedUrlSeconds;

    public SupabaseResumeStorageService(
            ObjectMapper objectMapper,
            @Value("${supabase.url}") String supabaseUrl,
            @Value("${supabase.service-role-key}") String serviceRoleKey,
            @Value("${supabase.storage.bucket:resumes}") String bucket,
            @Value("${app.storage.resume-max-bytes:512000}") long maxBytes,
            @Value("${app.storage.signed-url-seconds:300}") long signedUrlSeconds) {
        this.objectMapper = objectMapper;
        this.supabaseUrl = supabaseUrl.replaceAll("/+$", "");
        this.serviceRoleKey = serviceRoleKey.trim();
        this.bucket = bucket.trim();
        this.maxBytes = maxBytes;
        this.signedUrlSeconds = signedUrlSeconds;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    @Override
    public String uploadResume(UUID userId, MultipartFile file) {
        ResumeFileValidator.validatePdf(file, maxBytes);
        String key = buildKey(userId);
        String url = supabaseUrl + "/storage/v1/object/" + bucket + "/" + key;

        try {
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(15))
                    .header("Authorization", "Bearer " + serviceRoleKey)
                    .header("apikey", serviceRoleKey)
                    .header("Content-Type", "application/pdf")
                    .header("x-upsert", "true")
                    .POST(HttpRequest.BodyPublishers.ofByteArray(file.getBytes()))
                    .build();

            HttpResponse<String> res = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                log.error("Supabase resume upload failed ({}): {}", res.statusCode(), res.body());
                throw new IllegalStateException("Failed to upload resume to storage.");
            }
            return key;
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) Thread.currentThread().interrupt();
            log.error("Supabase resume upload error: {}", e.getMessage());
            throw new IllegalStateException("Failed to upload resume to storage.", e);
        }
    }

    @Override
    public String resolveViewUrl(UUID userId, String storageKey) {
        if (storageKey == null || storageKey.isBlank()) {
            return null;
        }
        String key = storageKey.startsWith("http") ? buildKey(userId) : storageKey;
        String url = supabaseUrl + "/storage/v1/object/sign/" + bucket + "/" + key;

        try {
            String body = objectMapper.writeValueAsString(Map.of("expiresIn", signedUrlSeconds));
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(5))
                    .header("Authorization", "Bearer " + serviceRoleKey)
                    .header("apikey", serviceRoleKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8))
                    .build();

            HttpResponse<String> res = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() < 200 || res.statusCode() >= 300) {
                log.warn("Supabase signed URL failed ({}): {}", res.statusCode(), res.body());
                return null;
            }
            JsonNode json = objectMapper.readTree(res.body());
            String signedPath = json.path("signedURL").asText("");
            if (signedPath.isBlank()) {
                return null;
            }
            return signedPath.startsWith("http")
                    ? signedPath
                    : supabaseUrl + "/storage/v1" + signedPath;
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) Thread.currentThread().interrupt();
            log.warn("Supabase signed URL error: {}", e.getMessage());
            return null;
        }
    }

    @Override
    public byte[] loadLocalResume(UUID userId) {
        throw new ResourceNotFoundException("Resume file is stored securely in cloud storage.");
    }

    @Override
    public void deleteResume(UUID userId, String storageKey) {
        if (storageKey == null || storageKey.isBlank()) {
            return;
        }
        String key = buildKey(userId);
        String url = supabaseUrl + "/storage/v1/object/" + bucket + "/" + key;
        try {
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(10))
                    .header("Authorization", "Bearer " + serviceRoleKey)
                    .header("apikey", serviceRoleKey)
                    .DELETE()
                    .build();
            HttpResponse<String> res = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() >= 400 && res.statusCode() != 404) {
                log.warn("Supabase resume delete failed ({}): {}", res.statusCode(), res.body());
            }
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) Thread.currentThread().interrupt();
            log.warn("Supabase resume delete error: {}", e.getMessage());
        }
    }

    private String buildKey(UUID userId) {
        return "resumes/" + userId + "/resume.pdf";
    }
}
