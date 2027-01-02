package com.mvp.jobxpa.common.config;

import com.mvp.jobxpa.common.security.CustomAccessDeniedHandler;
import com.mvp.jobxpa.common.security.CustomAuthenticationEntryPoint;
import com.mvp.jobxpa.common.security.jwt.JwtAuthenticationFilter;
import com.mvp.jobxpa.common.security.ratelimit.RateLimitFilter;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {
        private final JwtAuthenticationFilter jwtAuthenticationFilter;
        private final RateLimitFilter rateLimitFilter;

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http,
                        CustomAccessDeniedHandler customAccessDeniedHandler,
                        CustomAuthenticationEntryPoint customAuthenticationEntryPoint) {

                http
                                .cors(cors -> {
                                })
                                .headers(headers -> headers
                                                .frameOptions(frame -> frame.sameOrigin()))
                                .csrf(AbstractHttpConfigurer::disable) // Disable Cookies
                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // Do not
                                                                                                         // create
                                                                                                         // session and
                                                                                                         // store auth
                                                                                                         // in session
                                .formLogin(AbstractHttpConfigurer::disable) // Disable Form
                                .httpBasic(AbstractHttpConfigurer::disable) // Disable Basic
                                .exceptionHandling(ex -> ex
                                                .accessDeniedHandler(customAccessDeniedHandler)
                                                .authenticationEntryPoint(customAuthenticationEntryPoint))
                                .authorizeHttpRequests(auth -> auth
                                                .requestMatchers("/api/auth/sessions/**")
                                                .authenticated()
                                                .requestMatchers(
                                                                "/api/auth/**", "/api/otp/**", "/api/jobs/**",
                                                                "/api/companies/public/**",
                                                                "/api/users/roles/**",
                                                                "/api/job-seeker-profiles/public/**",
                                                                "/api/recruiter-profiles/public/**",
                                                                "/api/plans/**",
                                                                "/api/currency",
                                                                "/api/skills/**",
                                                                "/error",
                                                                "/swagger-ui/**",
                                                                "/v3/api-docs/**",
                                                                "/swagger-ui.html")
                                                .permitAll()
                                                .anyRequest().authenticated()) // Permits
                                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                                .addFilterAfter(rateLimitFilter, JwtAuthenticationFilter.class);

                return http.build();
        }
}
