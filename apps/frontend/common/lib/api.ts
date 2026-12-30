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

const isOnAuthPage = () => {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  return path === "/login" || path === "/register";
};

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

    // Access token expired → try refresh
    if (status === 401 && errorCode === ErrorCode.ACCESS_TOKEN_EXPIRED && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await api.post("/auth/refresh");
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.clear();
        sessionStorage.clear();
        try {
          await api.post("/auth/logout");
        } catch {}
        if (!isOnAuthPage()) {
          window.location.assign("/login");
        }
        return Promise.reject(refreshError);
      }
    }

    // Only redirect when THIS request explicitly requires authentication
    if (
      status === 401 &&
      errorCode === ErrorCode.USER_NOT_AUTHENTICATED &&
      originalRequest?.redirectOnUnauthenticated &&
      !isOnAuthPage()
    ) {
      window.location.assign("/login");
      return Promise.reject(error);
    }
    return Promise.reject(error);
  },
);
