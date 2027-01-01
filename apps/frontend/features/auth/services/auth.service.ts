import { api } from "@/common/lib/api";
import { ForgetPasswordRequest, GoogleLoginRequest, LoginRequest, RegisterRequest } from "../types/auth.types";
import { ApiResponse } from "@/common/types/api.types";
import { RoleType } from "@/common/types/role.types";

type AuthRoleData = {
  role?: RoleType;
};

async function detectBrowserHint(): Promise<string | undefined> {
  if (typeof navigator === "undefined") return undefined;
  try {
    const brave = (navigator as Navigator & { brave?: { isBrave?: () => Promise<boolean> } }).brave;
    if (brave && typeof brave.isBrave === "function" && (await brave.isBrave())) {
      return "Brave";
    }
  } catch {
    // Ignore detection errors
  }
  return undefined;
}

export const login = async (data: LoginRequest) => {
  const browserHint = await detectBrowserHint();
  const res = await api.post<ApiResponse<AuthRoleData | null>>("/auth/login", data, {
    headers: browserHint ? { "X-Browser-Name": browserHint } : undefined,
  });
  return res.data;
};

export const googleLogin = async (data: GoogleLoginRequest) => {
  const browserHint = await detectBrowserHint();
  const res = await api.post<ApiResponse<AuthRoleData | null>>("/auth/google", data, {
    headers: browserHint ? { "X-Browser-Name": browserHint } : undefined,
  });
  return res.data;
};

export const register = async (data: RegisterRequest) => {
  const res = await api.post<ApiResponse<null>>("/auth/register", data);
  return res.data;
};

export const forgetPassword = async (data: ForgetPasswordRequest) => {
  const res = await api.put<ApiResponse<null>>("/auth/forget-password", data);
  return res.data;
};

export const logout = async () => {
  const res = await api.post<ApiResponse<null>>("/auth/logout");
  return res.data;
};
