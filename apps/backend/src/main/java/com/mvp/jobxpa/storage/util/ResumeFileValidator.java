package com.mvp.jobxpa.storage.util;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

import org.springframework.web.multipart.MultipartFile;

import com.mvp.jobxpa.common.exception.BadRequestException;

public final class ResumeFileValidator {

    private static final byte[] PDF_MAGIC = "%PDF-".getBytes(StandardCharsets.US_ASCII);

    private ResumeFileValidator() {
    }

    public static void validatePdf(MultipartFile file, long maxBytes) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a PDF resume file.");
        }
        if (file.getSize() > maxBytes) {
            long maxKb = Math.max(1, maxBytes / 1024);
            throw new BadRequestException("Resume PDF must be " + maxKb + " KB or smaller.");
        }

        String contentType = file.getContentType();
        String originalName = file.getOriginalFilename();
        boolean validMime = "application/pdf".equalsIgnoreCase(contentType);
        boolean validExt = originalName != null && originalName.toLowerCase().endsWith(".pdf");
        if (!validMime && !validExt) {
            throw new BadRequestException("Only PDF files are allowed.");
        }

        try {
            byte[] header = new byte[PDF_MAGIC.length];
            try (var in = file.getInputStream()) {
                int read = in.read(header);
                if (read < PDF_MAGIC.length || !Arrays.equals(header, PDF_MAGIC)) {
                    throw new BadRequestException("Invalid PDF file.");
                }
            }
        } catch (IOException e) {
            throw new BadRequestException("Could not read uploaded resume file.");
        }
    }
}
