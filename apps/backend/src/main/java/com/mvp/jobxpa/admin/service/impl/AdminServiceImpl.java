package com.mvp.jobxpa.admin.service.impl;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobxpa.admin.dto.CompanyDeletionRequest;
import com.mvp.jobxpa.admin.dto.CompanyFilterRequest;
import com.mvp.jobxpa.admin.dto.CompanyInfoResponse;
import com.mvp.jobxpa.admin.dto.CompanyStatResponse;
import com.mvp.jobxpa.admin.dto.UserDeletionRequest;
import com.mvp.jobxpa.admin.dto.UserFilterRequest;
import com.mvp.jobxpa.admin.dto.UserInfoResponse;
import com.mvp.jobxpa.admin.dto.UserStatResponse;
import com.mvp.jobxpa.admin.mapper.AdminMapper;
import com.mvp.jobxpa.admin.service.AdminService;
import com.mvp.jobxpa.common.dto.PageResponse;
import com.mvp.jobxpa.common.exception.BadRequestException;
import com.mvp.jobxpa.common.exception.ResourceNotFoundException;
import com.mvp.jobxpa.company.dto.CompanyRecruiterResponse;
import com.mvp.jobxpa.company.entity.Company;
import com.mvp.jobxpa.company.enums.CompanyStatus;
import com.mvp.jobxpa.company.repository.CompanyRepository;
import com.mvp.jobxpa.company.specification.CompanySpecification;
import com.mvp.jobxpa.recruiter.entity.RecruiterProfile;
import com.mvp.jobxpa.recruiter.enums.RecruiterStatus;
import com.mvp.jobxpa.recruiter.repository.RecruiterProfileRepository;
import com.mvp.jobxpa.user.entity.User;
import com.mvp.jobxpa.user.enums.RoleType;
import com.mvp.jobxpa.user.repository.UserRepository;
import com.mvp.jobxpa.user.specification.UserSpecification;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminServiceImpl implements AdminService {
        private final UserRepository userRepository;
        private final AdminMapper adminMapper;
        private final CompanyRepository companyRepository;
        private final RecruiterProfileRepository recruiterProfileRepository;

        @Override
        public PageResponse<UserInfoResponse> getAllUsers(Pageable pageable, UserFilterRequest request) {
                Page<UserInfoResponse> page = userRepository
                                .findAll(UserSpecification.filter(request), pageable)
                                .map(adminMapper::toResponse);
                return PageResponse.of(page);
        }

        @Override
        public UserStatResponse getUserStats() {
                long totalUsers = 0;
                long jobseekers = 0;
                long recruiters = 0;
                long admins = 0;
                long deletedUsers = 0;

                for (Object[] row : userRepository.countGroupedByRoleAndDeleted()) {
                        RoleType role = (RoleType) row[0];
                        boolean deleted = Boolean.TRUE.equals(row[1]);
                        long count = (Long) row[2];
                        totalUsers += count;
                        if (deleted) {
                                deletedUsers += count;
                        } else if (role == RoleType.ROLE_JOB_SEEKER) {
                                jobseekers += count;
                        } else if (role == RoleType.ROLE_RECRUITER) {
                                recruiters += count;
                        } else if (role == RoleType.ROLE_ADMIN) {
                                admins += count;
                        }
                }

                return UserStatResponse.builder()
                                .totalUsers(totalUsers)
                                .jobseekers(jobseekers)
                                .recruiters(recruiters)
                                .admins(admins)
                                .deletedUsers(deletedUsers)
                                .build();
        }

        @Transactional
        @Override
        public void updateUserDeletionStatus(UUID id, UserDeletionRequest request) {
                User user = userRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

                // Restrict admin users from deleting themselves
                if (user.getRole() == RoleType.ROLE_ADMIN && request.deleted()) {
                        throw new BadRequestException(
                                        "Admin users cannot delete their own account. Please contact support for account removal.");
                }

                if (user.isDeleted() == request.deleted()) {
                        return;
                }

                user.setDeleted(request.deleted());
                userRepository.save(user);

        }

        @Override
        public PageResponse<CompanyInfoResponse> getAllCompany(Pageable pageable, CompanyFilterRequest request) {
                Page<Company> companiesPage = companyRepository.findAll(CompanySpecification.filter(request), pageable);
                List<UUID> companyIds = companiesPage.getContent().stream().map(Company::getId).toList();

                Map<UUID, Long> recruiterCounts = companyIds.isEmpty()
                                ? Map.of()
                                : recruiterProfileRepository.countActiveRecruitersByCompanyIds(companyIds).stream()
                                                .collect(Collectors.toMap(
                                                                row -> (UUID) row[0],
                                                                row -> (Long) row[1]));

                Page<CompanyInfoResponse> page = companiesPage
                                .map(company -> adminMapper.toResponse(
                                                company,
                                                recruiterCounts.getOrDefault(company.getId(), 0L)));
                return PageResponse.of(page);
        }

        @Override
        public CompanyStatResponse getCompanyStats() {
                long totalCompanies = 0;
                long activeCompanies = 0;
                long pendingCompanies = 0;
                long rejectedCompanies = 0;
                long suspendedCompanies = 0;
                long deletedCompanies = 0;

                for (Object[] row : companyRepository.countGroupedByStatusAndDeleted()) {
                        CompanyStatus status = (CompanyStatus) row[0];
                        boolean deleted = Boolean.TRUE.equals(row[1]);
                        long count = (Long) row[2];
                        if (deleted) {
                                deletedCompanies += count;
                                continue;
                        }
                        totalCompanies += count;
                        if (status == CompanyStatus.ACTIVE) {
                                activeCompanies += count;
                        } else if (status == CompanyStatus.PENDING) {
                                pendingCompanies += count;
                        } else if (status == CompanyStatus.REJECTED) {
                                rejectedCompanies += count;
                        } else if (status == CompanyStatus.SUSPENDED) {
                                suspendedCompanies += count;
                        }
                }

                return CompanyStatResponse.builder()
                                .totalCompanies(totalCompanies)
                                .activeCompanies(activeCompanies)
                                .pendingCompanies(pendingCompanies)
                                .rejectedCompanies(rejectedCompanies)
                                .suspendedCompanies(suspendedCompanies)
                                .deletedCompanies(deletedCompanies)
                                .build();
        }

        @Override
        public List<CompanyRecruiterResponse> getCompanyRecruiters(UUID companyId) {
                Company company = companyRepository.findById(companyId)
                                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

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
                                                .companyAdmin(company.getCreatedBy() != null
                                                                && company.getCreatedBy().getId()
                                                                                .equals(rp.getUser().getId()))
                                                .build())
                                .toList();
        }

        @Transactional
        @Override
        public void makeCompanyAdmin(UUID companyId, UUID recruiterUserId) {
                Company company = companyRepository.findById(companyId)
                                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

                RecruiterProfile target = recruiterProfileRepository.findActiveUserById(recruiterUserId)
                                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));

                if (target.getCompany() == null || !target.getCompany().getId().equals(company.getId())) {
                        throw new BadRequestException("Recruiter does not belong to this company.");
                }

                company.setCreatedBy(target.getUser());
                companyRepository.save(company);

                target.setStatus(RecruiterStatus.ACTIVE);
                recruiterProfileRepository.save(target);
        }

        @Transactional
        @Override
        public void updateCompanyStatus(UUID companyId, CompanyStatus status) {
                Company company = companyRepository.findById(companyId)
                                .orElseThrow(() -> new ResourceNotFoundException("Company not found."));

                if (status == company.getStatus()) {
                        return;
                }
                company.setStatus(status);
                companyRepository.save(company);
        }

        @Transactional
        @Override
        public void updateCompanyDeletionStatus(UUID id, CompanyDeletionRequest request) {
                Company company = companyRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
                if (company.isDeleted() == request.deleted()) {
                        return;
                }
                company.setDeleted(request.deleted());
                companyRepository.save(company);
        }

}
