import axios from "axios";
import { ErrorCode } from "../types/error.types";

declare module "axios" {
  interface AxiosRequestConfig {
    redirectOnUnauthenticated?: boolean;
  }
}

const isServer = typeof window === "undefined";
const apiBaseUrl = isServer
  ? `${(process.env.BACKEND_URL || "http://localhost:8080").replace(/\/$/, "")}/api`
  : process.env.NEXT_PUBLIC_API_URL || "/api";

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

const AUTH_ROUTES = ["/auth/login", "/auth/google", "/auth/register", "/auth/refresh", "/auth/logout"];
const PROTECTED_PREFIXES = ["/job-seeker", "/recruiter", "/admin"];

let isRedirectingToLogin = false;

const isOnAuthPage = () => {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  return path === "/login" || path === "/register";
};

const isOnProtectedPage = () => {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  return PROTECTED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
};

async function forceLogoutRedirect() {
  if (typeof window === "undefined" || isOnAuthPage() || isRedirectingToLogin) {
    return;
  }
  isRedirectingToLogin = true;
  localStorage.clear();
  sessionStorage.clear();
  try {
    await api.post("/auth/logout");
  } catch {
    // Ignore logout failures; still clear UI state and redirect
  }
  window.location.assign("/login");
}

api.interceptors.response.use(
  (res) => res,

  async (error) => {
    if (!error.response) {
      return Promise.reject(error);
    }
    const originalRequest = error.config;
    const status = error.response.status;
    const errorCode = error.response?.data?.errorCode;
    const requestUrl = originalRequest?.url ?? "";
    const isAuthRoute = AUTH_ROUTES.some((route) => requestUrl.includes(route));

    // Don't handle authentication failures from auth endpoints
    if (isAuthRoute) {
      return Promise.reject(error);
    }

    // Access token expired -> try refresh once
    if (status === 401 && errorCode === ErrorCode.ACCESS_TOKEN_EXPIRED && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await api.post("/auth/refresh");
        return api(originalRequest);
      } catch (refreshError) {
        await forceLogoutRedirect();
        return Promise.reject(refreshError);
      }
    }

    // Session revoked or refresh token expired -> logout & redirect
    if (status === 401 && errorCode === ErrorCode.REFRESH_TOKEN_EXPIRED) {
      await forceLogoutRedirect();
      return Promise.reject(error);
    }

    // Unauthenticated on a protected page (or explicitly marked request) -> logout & redirect
    if (
      status === 401 &&
      errorCode === ErrorCode.USER_NOT_AUTHENTICATED &&
      (originalRequest?.redirectOnUnauthenticated || isOnProtectedPage())
    ) {
      await forceLogoutRedirect();
      return Promise.reject(error);
    }

    return Promise.reject(error);
  },
);
