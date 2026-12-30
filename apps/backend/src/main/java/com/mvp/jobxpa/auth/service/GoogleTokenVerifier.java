package com.mvp.jobxpa.auth.service;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Set;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mvp.jobxpa.common.enums.ErrorCode;
import com.mvp.jobxpa.common.exception.UnauthorizedException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class GoogleTokenVerifier {

    private static final Set<String> VALID_ISSUERS = Set.of(
            "https://accounts.google.com",
            "accounts.google.com");

    private final String clientId;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public GoogleTokenVerifier(
            @Value("${google.client-id:}") String clientId,
            ObjectMapper objectMapper) {
        this.clientId = clientId != null ? clientId.trim() : "";
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    public GoogleUserInfo verify(String idToken) {
        if (clientId.isBlank()) {
            throw new UnauthorizedException("Google Sign-In is not configured on the server.",
                    ErrorCode.USER_NOT_AUTHENTICATED);
        }
        if (idToken == null || idToken.isBlank()) {
            throw new UnauthorizedException("Missing Google ID token.", ErrorCode.INVALID_CREDENTIALS);
        }

        try {
            String encoded = URLEncoder.encode(idToken.trim(), StandardCharsets.UTF_8);
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create("https://oauth2.googleapis.com/tokeninfo?id_token=" + encoded))
                    .timeout(Duration.ofSeconds(5))
                    .GET()
                    .build();

            HttpResponse<String> res = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() != 200 || res.body() == null) {
                throw new UnauthorizedException("Invalid Google token.", ErrorCode.INVALID_CREDENTIALS);
            }

            JsonNode node = objectMapper.readTree(res.body());
            String aud = textOrNull(node, "aud");
            String iss = textOrNull(node, "iss");
            String email = textOrNull(node, "email");
            String emailVerified = textOrNull(node, "email_verified");

            if (!clientId.equals(aud)) {
                throw new UnauthorizedException("Google token audience mismatch.", ErrorCode.INVALID_CREDENTIALS);
            }
            if (iss == null || !VALID_ISSUERS.contains(iss)) {
                throw new UnauthorizedException("Invalid Google token issuer.", ErrorCode.INVALID_CREDENTIALS);
            }
            if (email == null || !"true".equalsIgnoreCase(emailVerified)) {
                throw new UnauthorizedException("Google email is not verified.", ErrorCode.INVALID_CREDENTIALS);
            }

            String givenName = textOrNull(node, "given_name");
            String familyName = textOrNull(node, "family_name");
            String fullName = textOrNull(node, "name");
            String picture = textOrNull(node, "picture");

            if (givenName == null || givenName.isBlank()) {
                if (fullName != null && !fullName.isBlank()) {
                    String[] parts = fullName.trim().split("\\s+", 2);
                    givenName = parts[0];
                    if ((familyName == null || familyName.isBlank()) && parts.length > 1) {
                        familyName = parts[1];
                    }
                } else {
                    givenName = email.split("@")[0];
                }
            }
            if (familyName == null) {
                familyName = "";
            }

            return new GoogleUserInfo(email.trim().toLowerCase(), givenName.trim(), familyName.trim(), picture);
        } catch (UnauthorizedException e) {
            throw e;
        } catch (Exception e) {
            log.warn("Google ID token verification failed: {}", e.getMessage());
            throw new UnauthorizedException("Failed to verify Google Sign-In token.", ErrorCode.INVALID_CREDENTIALS);
        }
    }

    private String textOrNull(JsonNode node, String field) {
        JsonNode value = node.get(field);
        return (value != null && !value.isNull()) ? value.asText() : null;
    }

    public record GoogleUserInfo(
            String email,
            String firstName,
            String lastName,
            String pictureUrl) {
    }
}
