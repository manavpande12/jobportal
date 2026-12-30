package com.mvp.jobxpa.company.service.impl;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.common.enums.ErrorCode;
import com.mvp.jobxpa.common.exception.BadRequestException;
import com.mvp.jobxpa.common.exception.ConflictException;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.common.exception.UnauthorizedException;
import com.mvp.jobxpa.company.dto.CompanyRecruiterResponse;
import com.mvp.jobxpa.company.dto.CompanyResponse;
import com.mvp.jobxpa.company.dto.CreateCompanyRequest;
import com.mvp.jobxpa.company.dto.UpdateCompanyRequest;
import com.mvp.jobxpa.company.entity.Company;
import com.mvp.jobxpa.company.mapper.CompanyMapper;
import com.mvp.jobxpa.company.repository.CompanyRepository;
import com.mvp.jobxpa.company.service.CompanyService;
import com.mvp.jobxpa.company.utils.SlugUtils;
import com.mvp.jobxpa.recruiter.entity.RecruiterProfile;
import com.mvp.jobxpa.recruiter.enums.RecruiterStatus;
import com.mvp.jobxpa.recruiter.repository.RecruiterProfileRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyServiceImpl implements CompanyService {
    private final CompanyRepository companyRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyMapper companyMapper;

    @Override
    public CompanyResponse getCompanyByUserId(UUID userId) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository
                .findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        Company company = recruiterProfile.getCompany();
        return companyMapper.toResponse(company, recruiterProfile);
    }

    @Override
    @Transactional
    public void createCompany(UUID userId, CreateCompanyRequest request) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository.findActiveUserById(userId).orElseThrow(
                () -> new ResourceNotFoundException("Profile Not Found."));

        if (recruiterProfile.getCompany() != null) {
            throw new BadRequestException("Recruiter already has a company.");
        }

        String slug = SlugUtils.generateSlug(request.name());
        if (companyRepository.existsBySlug(slug)) {
            throw new ConflictException("Company with this name already exists.");
        }

        Company company = companyMapper.toEntity(request, recruiterProfile.getUser(), slug);
        companyRepository.save(company);

        recruiterProfile.setCompany(company);
        recruiterProfile.setStatus(RecruiterStatus.ACTIVE);
        recruiterProfileRepository.save(recruiterProfile);
    }

    @Transactional
    @Override
    public void updateCompany(UUID creatorId, UpdateCompanyRequest request) {
        Company company = companyRepository.findByCreatedBy_IdAndDeletedFalse(creatorId)
                .orElseThrow(() -> new UnauthorizedException("You are not authorized to update company data.",
                        ErrorCode.ACCESS_DENIED));

        companyMapper.patchEntity(company, request);
        companyRepository.save(company);
    }

    @Override
    public List<CompanyResponse> searchCompanies(String query) {
        if (query == null || query.trim().length() < 2) {
            return Collections.emptyList();
        }
        return companyRepository.findTop10ByNameContainingIgnoreCaseAndDeletedFalse(query.trim())
                .stream()
                .map(companyMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public void joinCompany(UUID userId, UUID companyId) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        if (recruiterProfile.getCompany() != null) {
            throw new BadRequestException("Recruiter already belongs to a company.");
        }

        Company company = companyRepository.findByIdAndDeletedFalse(companyId)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

        boolean isOriginalCreator = company.getCreatedBy() != null
                && company.getCreatedBy().getId().equals(userId);
        recruiterProfile.setCompany(company);
        recruiterProfile.setStatus(isOriginalCreator ? RecruiterStatus.ACTIVE : RecruiterStatus.ON_HOLD);
        recruiterProfileRepository.save(recruiterProfile);
    }

    @Override
    public List<CompanyRecruiterResponse> getCompanyRecruiters(UUID adminUserId) {
        Company company = companyRepository.findByCreatedBy_IdAndDeletedFalse(adminUserId)
                .orElseThrow(() -> new UnauthorizedException("Only the company admin can view team members.",
                        ErrorCode.ACCESS_DENIED));

        return recruiterProfileRepository.findActiveRecruitersByCompanyId(company.getId())
                .stream()
                .map(rp -> CompanyRecruiterResponse.builder()
                        .userId(rp.getUser().getId())
                        .firstName(rp.getUser().getFirstName())
                        .lastName(rp.getUser().getLastName())
                        .email(rp.getUser().getEmail())
                        .profilePictureUrl(rp.getUser().getProfilePictureUrl())
                        .designation(rp.getDesignation())
                        .status(rp.getStatus())
                        .companyAdmin(company.getCreatedBy().getId().equals(rp.getUser().getId()))
                        .build())
                .toList();
    }

    @Override
    @Transactional
    public void approveRecruiter(UUID adminUserId, UUID recruiterUserId) {
        Company company = companyRepository.findByCreatedBy_IdAndDeletedFalse(adminUserId)
                .orElseThrow(() -> new UnauthorizedException("Only the company admin can approve recruiters.",
                        ErrorCode.ACCESS_DENIED));

        RecruiterProfile target = recruiterProfileRepository.findActiveUserById(recruiterUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));

        if (target.getCompany() == null || !target.getCompany().getId().equals(company.getId())) {
            throw new BadRequestException("Recruiter does not belong to your company.");
        }

        target.setStatus(RecruiterStatus.ACTIVE);
        recruiterProfileRepository.save(target);
    }

    @Override
    @Transactional
    public void removeRecruiter(UUID adminUserId, UUID recruiterUserId) {
        Company company = companyRepository.findByCreatedBy_IdAndDeletedFalse(adminUserId)
                .orElseThrow(() -> new UnauthorizedException("Only the company admin can remove recruiters.",
                        ErrorCode.ACCESS_DENIED));

        if (adminUserId.equals(recruiterUserId)) {
            throw new BadRequestException("Company admin cannot remove themselves.");
        }

        RecruiterProfile target = recruiterProfileRepository.findActiveUserById(recruiterUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));

        if (target.getCompany() == null || !target.getCompany().getId().equals(company.getId())) {
            throw new BadRequestException("Recruiter does not belong to your company.");
        }

        target.setCompany(null);
        target.setStatus(RecruiterStatus.NONE);
        recruiterProfileRepository.save(target);
    }

    @Override
    @Transactional
    public void deleteCompany(UUID adminUserId) {
        Company company = companyRepository.findByCreatedBy_IdAndDeletedFalse(adminUserId)
                .orElseThrow(() -> new UnauthorizedException("Only the company admin can delete the company.",
                        ErrorCode.ACCESS_DENIED));

        List<RecruiterProfile> recruiters = recruiterProfileRepository.findActiveRecruitersByCompanyId(company.getId());
        for (RecruiterProfile rp : recruiters) {
            rp.setCompany(null);
            rp.setStatus(RecruiterStatus.NONE);
        }
        recruiterProfileRepository.saveAll(recruiters);

        company.setDeleted(true);
        companyRepository.save(company);
    }

    @Override
    @Transactional
    public void leaveCompany(UUID userId) {
        RecruiterProfile recruiterProfile = recruiterProfileRepository.findActiveUserById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        Company company = recruiterProfile.getCompany();
        if (company == null) {
            throw new BadRequestException("You are not associated with any company.");
        }

        if (company.getCreatedBy() != null && company.getCreatedBy().getId().equals(userId)) {
            throw new BadRequestException("Company admin cannot leave the company. Delete the company instead.");
        }

        recruiterProfile.setCompany(null);
        recruiterProfile.setStatus(RecruiterStatus.NONE);
        recruiterProfileRepository.save(recruiterProfile);
    }

}
