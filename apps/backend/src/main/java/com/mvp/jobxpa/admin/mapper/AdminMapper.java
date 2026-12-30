package com.mvp.jobxpa.admin.mapper;

import org.springframework.stereotype.Component;

import com.mvp.jobxpa.admin.dto.CompanyInfoResponse;
import com.mvp.jobxpa.admin.dto.UserInfoResponse;
import com.mvp.jobxpa.company.entity.Company;
import com.mvp.jobxpa.user.entity.User;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class AdminMapper {
    public UserInfoResponse toResponse(User user) {
        if (user == null) {
            return null;
        }

        return UserInfoResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .profilePictureUrl(user.getProfilePictureUrl())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .deleted(user.isDeleted())
                .build();
    }

    public CompanyInfoResponse toResponse(Company company) {
        return toResponse(company, 0L);
    }

    public CompanyInfoResponse toResponse(Company company, long recruiterCount) {
        if (company == null) {
            return null;
        }
        return CompanyInfoResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .slug(company.getSlug())
                .domain(company.getDomain())
                .headline(company.getHeadline())
                .industry(company.getIndustry())
                .companySize(company.getCompanySize())
                .foundedYear(company.getFoundedYear())
                .status(company.getStatus())
                .recruiterCount(recruiterCount)
                .deleted(company.isDeleted())
                .createdAt(company.getCreatedAt())
                .updatedAt(company.getUpdatedAt())
                .build();
    }
}
