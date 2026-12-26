import { GET_ROUTE_TABS } from "@/common/config/routes";
import { RoleType } from "@/common/types/role.types";

export type PublicNavItem = {
  label: string;
  url: string;
};

export const PUBLIC_ROUTES: PublicNavItem[] = [
  { label: "Overview", url: "/" },
  { label: "Jobs", url: "/jobs" },
  { label: "Pricing", url: "/pricing" },
  { label: "Contact", url: "/contact" },
];

export const DASHBOARD_BY_ROLE: Record<RoleType, string> = {
  [RoleType.RECRUITER]: "/recruiter",
  [RoleType.ADMIN]: "/admin",
  [RoleType.JOB_SEEKER]: "/job-seeker",
};

export function isNavRouteActive(pathname: string, url: string): boolean {
  const clean = pathname.split("?")[0].replace(/\/$/, "") || "/";
  const target = url.replace(/\/$/, "") || "/";
  if (target === "/") return clean === "/";
  return clean === target || clean.startsWith(`${target}/`);
}

/**
 * Show back button only on nested sub-pages (e.g. create/edit/detail views),
 * not on top-level routes already directly accessible from the sidebar.
 */
export function shouldShowBackButton(
  pathname: string,
  role: RoleType,
  rootPath: string
): boolean {
  const clean = pathname.split("?")[0].replace(/\/$/, "") || "/";
  const normalizedRoot = rootPath.replace(/\/$/, "") || "/";

  if (clean === normalizedRoot) return false;

  const topLevelPaths = GET_ROUTE_TABS(role)
    .filter((tab) => !tab.hide)
    .map((tab) => tab.path.replace(/\/$/, ""));

  return !topLevelPaths.includes(clean);
}
