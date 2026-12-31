package com.mvp.jobxpa.notification.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.mvp.jobxpa.notification.dto.SendOtpEmailRequest;
import com.mvp.jobxpa.notification.service.EmailService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class EmailServiceImpl implements EmailService {
    private static final int OTP_EXPIRY_MINUTES = 5;
    private static final String BREVO_SEND_EMAIL_URL = "https://api.brevo.com/v3/smtp/email";

    private final EmailTemplateBuilder emailTemplateBuilder;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;
    private final String brevoApiKey;
    private final String fromEmail;
    private final String fromName;

    public EmailServiceImpl(
            EmailTemplateBuilder emailTemplateBuilder,
            ObjectMapper objectMapper,
            @Value("${brevo.api-key:}") String brevoApiKey,
            @Value("${app.mail.from:}") String fromEmail,
            @Value("${app.mail.from-name:JobXpa}") String fromName) {
        this.emailTemplateBuilder = emailTemplateBuilder;
        this.objectMapper = objectMapper;
        this.brevoApiKey = brevoApiKey != null ? brevoApiKey.trim() : "";
        this.fromEmail = fromEmail != null ? fromEmail.trim() : "";
        this.fromName = fromName != null && !fromName.isBlank() ? fromName.trim() : "JobXpa";
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    @Override
    public void sendOtpInEmail(SendOtpEmailRequest request) {
        if (brevoApiKey.isBlank()) {
            throw new IllegalStateException("BREVO_API_KEY is not configured.");
        }
        if (fromEmail.isBlank()) {
            throw new IllegalStateException("MAIL_FROM is not configured.");
        }

        try {
            String subject = request.subject() != null && !request.subject().isBlank()
                    ? request.subject()
                    : "Verification Code";
            String plainText = emailTemplateBuilder.buildOtpPlainText(request.otp(), OTP_EXPIRY_MINUTES);
            String htmlBody = emailTemplateBuilder.buildOtpHtml(subject, request.otp(), OTP_EXPIRY_MINUTES);

            Map<String, Object> payload = Map.of(
                    "sender", Map.of("name", fromName, "email", fromEmail),
                    "to", List.of(Map.of("email", request.to().trim().toLowerCase())),
                    "subject", subject,
                    "htmlContent", htmlBody,
                    "textContent", plainText);

            String jsonBody = objectMapper.writeValueAsString(payload);
            HttpRequest httpRequest = HttpRequest.newBuilder()
                    .uri(URI.create(BREVO_SEND_EMAIL_URL))
                    .timeout(Duration.ofSeconds(10))
                    .header("accept", "application/json")
                    .header("content-type", "application/json")
                    .header("api-key", brevoApiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody, StandardCharsets.UTF_8))
                    .build();

            HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                log.error("Brevo API error ({}): {}", response.statusCode(), response.body());
                throw new IllegalStateException("Failed to send OTP email.");
            }
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
            log.error("Failed to send OTP email via Brevo API: {}", e.getMessage());
            throw new IllegalStateException("Failed to send OTP email.", e);
        }
    }
}
