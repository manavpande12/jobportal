package com.mvp.jobportal.company.dto;

import jakarta.validation.constraints.*;

public record UpdateCompanyRequest(

        @Size(min = 2, max = 60, message = "Company name must be between 2 and 60 characters") String name,

        @Size(min = 2, max = 100, message = "Headline must be between 2 and 100 characters") String headline,

        @Size(min = 2, max = 25, message = "Industry must be between 2 and 50 characters") String industry,

        @Size(min = 3, max = 255, message = "Domain must be between 3 and 255 characters") @Pattern(regexp = "^(https?:\\/\\/)?([\\w-]+\\.)+[\\w-]{2,}$", message = "Invalid domain format") String domain,

        @Min(value = 1, message = "Company size must be at least 1") @Max(value = 1000000, message = "Company size is too large") Integer companySize,

        @Min(value = 1800, message = "Founded year is invalid") @Max(value = 2100, message = "Founded year is invalid") Integer foundedYear,

        @Size(max = 500, message = "Logo URL cannot exceed 500 characters") @Pattern(regexp = "^https?://.+$", message = "Invalid logo URL") String logo,

        @NotBlank(message = "Company phone number is required") @Pattern(regexp = "^\\+[1-9]\\d{7,14}$", message = "Enter a valid international phone number with country code") String phone

) {
}