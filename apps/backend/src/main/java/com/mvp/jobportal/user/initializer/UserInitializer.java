package com.mvp.jobportal.user.initializer;

import com.mvp.jobportal.user.dto.CreateUserRequest;
import com.mvp.jobportal.user.enums.RoleType;
import com.mvp.jobportal.user.service.UserService;
import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserInitializer implements CommandLineRunner {

    private final UserService userService;

    @Value("${app.bootstrap-admin.email:}")
    private String email;

    @Value("${app.bootstrap-admin.password:}")
    private String password;

    @Value("${app.bootstrap-admin.first-name:}")
    private String firstName;

    @Value("${app.bootstrap-admin.last-name:}")
    private String lastName;

    @Override
    public void run(String... args) {
        if (email.isBlank() || password.isBlank()) {
            return;
        }
        seedAdminUser();
    }

    private void seedAdminUser() {
        CreateUserRequest request = CreateUserRequest.builder()
                .email(email)
                .password(password)
                .firstName(firstName)
                .lastName(lastName)
                .role(RoleType.ROLE_ADMIN)
                .build();
        userService.createAdmin(request);
    }
}