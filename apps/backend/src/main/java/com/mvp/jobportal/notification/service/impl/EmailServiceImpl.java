package com.mvp.jobportal.notification.service.impl;

import com.mvp.jobportal.notification.dto.SendOtpEmailRequest;
import com.mvp.jobportal.notification.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.util.HtmlUtils;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Year;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {
    private static final String OTP_TEMPLATE_PATH = "templates/otp-email.html";
    private static final int OTP_EXPIRY_MINUTES = 5;

    private final JavaMailSender javaMailSender;

    @Override
    public void sendOtpInEmail(SendOtpEmailRequest request) {
        try {
            MimeMessage message = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    message,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name());

            String plainText = "Your verification code is: " + request.otp()
                    + ". This code expires in " + OTP_EXPIRY_MINUTES + " minutes.";
            String htmlBody = buildOtpHtml(request.subject(), request.otp());

            helper.setTo(request.to());
            helper.setSubject(request.subject());
            helper.setText(plainText, htmlBody);

            javaMailSender.send(message);
        } catch (MessagingException | IOException e) {
            throw new IllegalStateException("Failed to send OTP email.", e);
        }
    }

    private String buildOtpHtml(String subject, String otp) throws IOException {
        ClassPathResource resource = new ClassPathResource(OTP_TEMPLATE_PATH);
        String template = resource.getContentAsString(StandardCharsets.UTF_8);

        return template
                .replace("{{SUBJECT}}", HtmlUtils.htmlEscape(subject != null ? subject : "Verification Code"))
                .replace("{{OTP}}", HtmlUtils.htmlEscape(otp))
                .replace("{{EXPIRY_MINUTES}}", String.valueOf(OTP_EXPIRY_MINUTES))
                .replace("{{YEAR}}", String.valueOf(Year.now().getValue()));
    }
}
