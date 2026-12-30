// Login
export type LoginRequest = {
    email: string;
    password: string;
}

// Register
export type RegisterRequest = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: string;
}

// Forget Password
export type ForgetPasswordRequest = { email: string; newPassword: string };

// Google OAuth
export type GoogleLoginRequest = {
    idToken: string;
    role?: string;
};

// Logout

