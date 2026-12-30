package com.mvp.jobxpa.recruiter.mapper;

import org.springframework.stereotype.Component;

import com.mvp.jobxpa.common.util.PatchUtils;
import com.mvp.jobxpa.recruiter.dto.RecruiterPublicProfileResponse;
import com.mvp.jobxpa.recruiter.dto.RecruiterProfileResponse;
import com.mvp.jobxpa.recruiter.dto.UpdateRecruiterProfileRequest;
import com.mvp.jobxpa.recruiter.entity.RecruiterProfile;
import com.mvp.jobxpa.user.entity.User;

@Component
public class RecruiterProfileMapper {

    public RecruiterProfileResponse toResponse(RecruiterProfile recruiterProfile) {
        if (recruiterProfile == null) {
            return null;
        }
        return RecruiterProfileResponse.builder()
                .userId(recruiterProfile.getUser().getId())
                .companyId(
                        recruiterProfile.getCompany() != null
                                ? recruiterProfile.getCompany().getId()
                                : null)
                .email(recruiterProfile.getUser().getEmail())
                .profilePictureUrl(recruiterProfile.getUser().getProfilePictureUrl())
                .firstName(recruiterProfile.getUser().getFirstName())
                .lastName(recruiterProfile.getUser().getLastName())
                .createdAt(recruiterProfile.getUser().getCreatedAt())
                .updatedAt(recruiterProfile.getUpdatedAt())
                .designation(recruiterProfile.getDesignation())
                .status(recruiterProfile.getStatus())
                .companyAdmin(recruiterProfile.getCompany() != null
                        && recruiterProfile.getCompany().getCreatedBy() != null
                        && recruiterProfile.getCompany().getCreatedBy().getId()
                                .equals(recruiterProfile.getUser().getId()))
                .build();
    }

    public RecruiterPublicProfileResponse toPublicResponse(RecruiterProfile recruiterProfile) {
        if (recruiterProfile == null) {
            return null;
        }
        var company = recruiterProfile.getCompany() != null && !recruiterProfile.getCompany().isDeleted()
                ? recruiterProfile.getCompany()
                : null;
        return RecruiterPublicProfileResponse.builder()
                .id(recruiterProfile.getUser().getId())
                .companyId(company != null ? company.getId() : null)
                .email(recruiterProfile.getUser().getEmail())
                .profilePictureUrl(recruiterProfile.getUser().getProfilePictureUrl())
                .firstName(recruiterProfile.getUser().getFirstName())
                .lastName(recruiterProfile.getUser().getLastName())
                .designation(recruiterProfile.getDesignation())
                .companyName(company != null ? company.getName() : null)
                .companySlug(company != null ? company.getSlug() : null)
                .companyHeadline(company != null ? company.getHeadline() : null)
                .companyIndustry(company != null ? company.getIndustry() : null)
                .companyDomain(company != null ? company.getDomain() : null)
                .companySize(company != null ? company.getCompanySize() : null)
                .companyFoundedYear(company != null ? company.getFoundedYear() : null)
                .build();
    }

    public RecruiterProfile toEntity(User user) {
        return RecruiterProfile.builder()
                .user(user)
                .build();
    }

    public void patchEntity(RecruiterProfile recruiterProfile, UpdateRecruiterProfileRequest request) {
        PatchUtils.setIfNotNull(recruiterProfile::setDesignation, request.designation());
    }
}
