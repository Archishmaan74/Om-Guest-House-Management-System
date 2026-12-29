package com.omguesthouse.backend.service;

import com.resend.Resend;
import com.resend.services.emails.model.CreateEmailOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final Resend resend;
    private final String from;
    private final String frontendBaseUrl;

    public EmailService(
            @Value("${resend.api-key}") String apiKey,
            @Value("${resend.from-email}") String from,
            @Value("${app.frontend.base-url}") String frontendBaseUrl
    ) {
        this.resend = new Resend(apiKey);
        this.from = from;
        this.frontendBaseUrl = frontendBaseUrl;
    }

    public void sendPasswordResetEmail(String to, String token) {

        String resetLink = frontendBaseUrl
                + "/reset-password?token="
                + token;

        CreateEmailOptions email = CreateEmailOptions.builder()
                .from(from)
                .to(to)
                .subject("Reset Your OM Guest House Password")
                .text(
                        "Hello,\n\n"
                                + "We received a request to reset your OM Guest House account password.\n\n"
                                + "Click the link below to reset your password:\n"
                                + resetLink
                                + "\n\n"
                                + "This link is valid for 15 minutes and can only be used once.\n\n"
                                + "If you did not request a password reset, you can safely ignore this email.\n\n"
                                + "Regards,\n"
                                + "OM Guest House Team"
                )
                .build();

        try {
            resend.emails().send(email);
        } catch (Exception exception) {
            throw new RuntimeException(
                    "Failed to send password reset email.",
                    exception
            );
        }
    }
}