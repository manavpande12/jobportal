package com.mvp.jobportal.admin.service.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.admin.dto.CompanyDeletionRequest;
import com.mvp.jobportal.admin.dto.CompanyFilterRequest;
import com.mvp.jobportal.admin.dto.CompanyInfoResponse;
import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.admin.mapper.AdminMapper;
import com.mvp.jobportal.admin.service.AdminService;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
import com.mvp.jobportal.company.entity.Company;
import com.mvp.jobportal.company.enums.CompanyStatus;
import com.mvp.jobportal.company.repository.CompanyRepository;
import com.mvp.jobportal.company.specification.CompanySpecification;
import com.mvp.jobportal.user.entity.User;
import com.mvp.jobportal.user.enums.RoleType;
import com.mvp.jobportal.user.repository.UserRepository;
import com.mvp.jobportal.user.specification.UserSpecification;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminServiceImpl implements AdminService {
        private final UserRepository userRepository;
        private final AdminMapper adminMapper;
        private final CompanyRepository companyRepository;

        @Override
        public PageResponse<UserInfoResponse> getAllUsers(Pageable pageable, UserFilterRequest request) {
                Page<UserInfoResponse> page = userRepository
                                .findAll(UserSpecification.filter(request), pageable)
                                .map(adminMapper::toResponse);
                return PageResponse.of(page);
        }

        @Override
        public UserStatResponse getUserStats() {
                List<User> users = userRepository.findAll();

                return UserStatResponse.builder()
                                .totalUsers(users.size())
                                .jobseekers(users.stream()
                                                .filter(u -> u.getRole() == RoleType.ROLE_JOB_SEEKER && !u.isDeleted())
                                                .count())
                                .recruiters(users.stream()
                                                .filter(u -> u.getRole() == RoleType.ROLE_RECRUITER && !u.isDeleted())
                                                .count())
                                .admins(users.stream()
                                                .filter(u -> u.getRole() == RoleType.ROLE_ADMIN && !u.isDeleted())
                                                .count())
                                .deletedUsers(users.stream()
                                                .filter(User::isDeleted)
                                                .count())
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
                Page<CompanyInfoResponse> page = companyRepository
                                .findAll(CompanySpecification.filter(request), pageable)
                                .map(adminMapper::toResponse);
                return PageResponse.of(page);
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
