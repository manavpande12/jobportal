import { JwtPayload } from "@/common/types/jwt.types";
import { jwtDecode } from "jwt-decode";

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
};

export const isTokenExpired = (payload: JwtPayload | null): boolean => {
  if (!payload || typeof payload.exp !== "number") return true;
  return payload.exp * 1000 <= Date.now();
};
