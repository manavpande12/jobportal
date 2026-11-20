package com.mvp.jobportal.admin.service.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mvp.jobportal.admin.dto.UserDeletionRequest;
import com.mvp.jobportal.admin.dto.UserFilterRequest;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.admin.dto.UserStatResponse;
import com.mvp.jobportal.admin.mapper.AdminMapper;
import com.mvp.jobportal.admin.service.AdminService;
import com.mvp.jobportal.common.dto.PageResponse;
import com.mvp.jobportal.common.exception.BadRequestException;
import com.mvp.jobportal.common.exception.ResourceNotFoundException;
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
                if (user.isDeleted() == request.deleted()) {
                        throw new BadRequestException(null);
                }

                user.setDeleted(request.deleted());
                userRepository.save(user);

        }

}
