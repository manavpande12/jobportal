import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { ROLE_DASHBOARD, RoleType, isValidRole } from "@/common/types/role.types";
import { UserResponse } from "@/common/types/user.types";

export async function redirectToDashboard(role?: string | null) {
  // Navigate immediately when login/register already provided the role (avoids extra /users/me round-trip)
  if (role && isValidRole(role)) {
    window.location.assign(ROLE_DASHBOARD[role as RoleType]);
    return;
  }

  try {
    const res = await api.get<ApiResponse<UserResponse>>("/users/me");
    const fetchedRole = res.data?.data?.role;
    if (fetchedRole && isValidRole(fetchedRole)) {
      window.location.assign(ROLE_DASHBOARD[fetchedRole]);
      return;
    }
  } catch {
    // Fall back to home
  }

  window.location.assign("/");
}
