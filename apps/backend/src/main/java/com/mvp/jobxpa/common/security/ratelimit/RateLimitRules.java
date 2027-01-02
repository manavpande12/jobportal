package com.mvp.jobxpa.common.security.ratelimit;

/**
 * Central rate-limit policy table for every API group.
 * Adjust limits here without modifying filter or storage logic.
 */
public final class RateLimitRules {

    private static final RateLimitRule OTP_SEND = new RateLimitRule("otp-send", 5, 15 * 60);
    private static final RateLimitRule OTP_VERIFY = new RateLimitRule("otp-verify", 10, 15 * 60);
    private static final RateLimitRule LOGIN = new RateLimitRule("auth-login", 10, 5 * 60);
    private static final RateLimitRule REGISTER = new RateLimitRule("auth-register", 5, 15 * 60);
    private static final RateLimitRule GOOGLE_AUTH = new RateLimitRule("auth-google", 15, 5 * 60);
    private static final RateLimitRule FORGOT_PASSWORD = new RateLimitRule("auth-forgot", 5, 15 * 60);
    private static final RateLimitRule AUTH_REFRESH = new RateLimitRule("auth-refresh", 30, 5 * 60);
    private static final RateLimitRule RESUME_MUTATE = new RateLimitRule("resume-mutate", 10, 15 * 60);
    private static final RateLimitRule PAYMENTS = new RateLimitRule("payments", 10, 5 * 60);
    private static final RateLimitRule APPLY = new RateLimitRule("apply", 20, 5 * 60);
    private static final RateLimitRule JOB_POST_CREATE = new RateLimitRule("job-post-create", 20, 10 * 60);
    private static final RateLimitRule COMPANY_MUTATE = new RateLimitRule("company-mutate", 5, 15 * 60);
    private static final RateLimitRule COMPANY_SEARCH = new RateLimitRule("company-search", 30, 60);
    private static final RateLimitRule ADMIN_READ = new RateLimitRule("admin-read", 60, 60);
    private static final RateLimitRule PUBLIC_READ = new RateLimitRule("public-read", 60, 60);
    private static final RateLimitRule WRITE_DEFAULT = new RateLimitRule("write-default", 40, 60);
    private static final RateLimitRule GLOBAL_READ = new RateLimitRule("global-read", 120, 60);

    private RateLimitRules() {
    }

    public static RateLimitRule resolve(String method, String path) {
        boolean isGet = "GET".equalsIgnoreCase(method);
        boolean isPost = "POST".equalsIgnoreCase(method);
        boolean isWrite = !isGet && !"HEAD".equalsIgnoreCase(method);

        // OTP & Email quota protection
        if (isPost && path.startsWith("/api/otp/sent-otp")) {
            return OTP_SEND;
        }
        if (isPost && path.startsWith("/api/otp/verify-otp")) {
            return OTP_VERIFY;
        }

        // Auth endpoints
        if (path.startsWith("/api/auth/refresh")) {
            return AUTH_REFRESH;
        }
        if (path.startsWith("/api/auth/login")) {
            return LOGIN;
        }
        if (path.startsWith("/api/auth/register")) {
            return REGISTER;
        }
        if (path.startsWith("/api/auth/google")) {
            return GOOGLE_AUTH;
        }
        if (path.startsWith("/api/auth/forget-password")) {
            return FORGOT_PASSWORD;
        }

        // Storage, payments & high-cost writes
        if (isWrite && path.startsWith("/api/resumes")) {
            return RESUME_MUTATE;
        }
        if (isWrite && path.startsWith("/api/payments")) {
            return PAYMENTS;
        }
        if (isPost && path.startsWith("/api/applications")) {
            return APPLY;
        }
        if (isPost && path.startsWith("/api/job-posts")) {
            return JOB_POST_CREATE;
        }
        if (isPost && (path.startsWith("/api/companies/me") || path.contains("/join"))) {
            return COMPANY_MUTATE;
        }

        // Search / autocomplete & admin reads
        if (isGet && path.startsWith("/api/companies/search")) {
            return COMPANY_SEARCH;
        }
        if (isGet && path.startsWith("/api/admin")) {
            return ADMIN_READ;
        }

        // Public scraping protection
        if (isGet && isPublicReadPath(path)) {
            return PUBLIC_READ;
        }

        return isWrite ? WRITE_DEFAULT : GLOBAL_READ;
    }

    private static boolean isPublicReadPath(String path) {
        return path.startsWith("/api/jobs")
                || path.startsWith("/api/companies/public")
                || path.startsWith("/api/job-seeker-profiles/public")
                || path.startsWith("/api/recruiter-profiles/public")
                || path.startsWith("/api/users/roles")
                || path.startsWith("/api/skills")
                || path.startsWith("/api/plans")
                || path.startsWith("/api/currency");
    }
}
