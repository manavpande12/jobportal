import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { ROLE_DASHBOARD, RoleType, isValidRole } from "@/common/types/role.types";
import { UserResponse } from "@/common/types/user.types";

export async function redirectToDashboard(fallbackRole?: RoleType) {
  try {
    const res = await api.get<ApiResponse<UserResponse>>("/users/me");
    const role = res.data?.data?.role;
    if (role && isValidRole(role)) {
      window.location.assign(ROLE_DASHBOARD[role]);
      return;
    }
  } catch {
    // Fall back to known role or home
  }

  if (fallbackRole && ROLE_DASHBOARD[fallbackRole]) {
    window.location.assign(ROLE_DASHBOARD[fallbackRole]);
    return;
  }

  window.location.assign("/");
}
