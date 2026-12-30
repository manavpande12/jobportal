package com.mvp.jobxpa.notification.service.impl;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Year;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.web.util.HtmlUtils;

@Component
public class EmailTemplateBuilder {
    private static final String OTP_HTML_PATH = "templates/otp-email.html";
    private static final String OTP_CSS_PATH = "templates/otp-email.css";

    public String buildOtpPlainText(String otp, int expiryMinutes) {
        return "Your JobXpa verification code is: " + otp
                + ". This code expires in " + expiryMinutes + " minutes.";
    }

    public String buildOtpHtml(String subject, String otp, int expiryMinutes) throws IOException {
        String html = loadResource(OTP_HTML_PATH);
        String css = loadResource(OTP_CSS_PATH);

        String safeSubject = subject != null && !subject.isBlank() ? subject : "Verification Code";
        OtpCopy copy = resolveCopy(safeSubject);

        return html
                .replace("{{STYLES}}", css)
                .replace("{{SUBJECT}}", HtmlUtils.htmlEscape(safeSubject))
                .replace("{{EYEBROW}}", HtmlUtils.htmlEscape(copy.eyebrow()))
                .replace("{{MESSAGE}}", HtmlUtils.htmlEscape(copy.message()))
                .replace("{{SECURITY_NOTE}}", HtmlUtils.htmlEscape(copy.securityNote()))
                .replace("{{OTP}}", HtmlUtils.htmlEscape(otp))
                .replace("{{EXPIRY_MINUTES}}", String.valueOf(expiryMinutes))
                .replace("{{YEAR}}", String.valueOf(Year.now().getValue()));
    }

    private OtpCopy resolveCopy(String subject) {
        String lower = subject.toLowerCase();
        boolean isPasswordReset = lower.contains("password") || lower.contains("reset");

        if (isPasswordReset) {
            return new OtpCopy(
                    "Password Reset",
                    "We received a request to reset your JobXpa password. Enter the one-time code below to set a new password.",
                    "If you did not request a password reset, you can safely ignore this email — your password will stay unchanged.");
        }

        return new OtpCopy(
                "Email Verification",
                "Use the one-time verification code below to verify your email and continue creating your JobXpa account.",
                "If you did not try to sign up or verify this email on JobXpa, you can safely ignore this message.");
    }

    private String loadResource(String path) throws IOException {
        return new ClassPathResource(path).getContentAsString(StandardCharsets.UTF_8);
    }

    private record OtpCopy(String eyebrow, String message, String securityNote) {
    }
}
