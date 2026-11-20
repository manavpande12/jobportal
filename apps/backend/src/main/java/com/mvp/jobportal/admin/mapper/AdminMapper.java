package com.mvp.jobportal.admin.mapper;

import org.springframework.stereotype.Component;
import com.mvp.jobportal.admin.dto.UserInfoResponse;
import com.mvp.jobportal.user.entity.User;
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
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .deleted(user.isDeleted())
                .build();
    }
}
