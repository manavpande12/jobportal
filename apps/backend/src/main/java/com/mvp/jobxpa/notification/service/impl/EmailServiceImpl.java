package com.mvp.jobxpa.notification.service.impl;

import com.mvp.jobxpa.notification.dto.SendOtpEmailRequest;
import com.mvp.jobxpa.notification.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {
    private static final int OTP_EXPIRY_MINUTES = 5;

    private final JavaMailSender javaMailSender;
    private final EmailTemplateBuilder emailTemplateBuilder;

    @Value("${app.mail.from}")
    private String fromEmail;

    @Value("${app.mail.from-name:JobXpa}")
    private String fromName;

    @Override
    public void sendOtpInEmail(SendOtpEmailRequest request) {
        try {
            MimeMessage message = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    message,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name());

            String plainText = emailTemplateBuilder.buildOtpPlainText(request.otp(), OTP_EXPIRY_MINUTES);
            String htmlBody = emailTemplateBuilder.buildOtpHtml(request.subject(), request.otp(), OTP_EXPIRY_MINUTES);

            helper.setFrom(fromEmail, fromName);
            helper.setTo(request.to());
            helper.setSubject(request.subject());
            helper.setText(plainText, htmlBody);

            javaMailSender.send(message);
        } catch (MessagingException | IOException e) {
            throw new IllegalStateException("Failed to send OTP email.", e);
        }
    }
}
