import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isValidRole, ROLE_DASHBOARD, RoleType } from "./common/types/role.types";
import { isRouteMatch, ROUTES } from "./common/config/routes";
import { decodeToken, isTokenExpired } from "./common/lib/jwt";

function getBackendApiUrl(): string {
  const configured = process.env.BACKEND_URL;
  if (configured && configured.startsWith("http")) {
    return `${configured.replace(/\/$/, "")}/api`;
  }
  const publicApi = process.env.NEXT_PUBLIC_API_URL;
  if (publicApi && publicApi.startsWith("http")) {
    return publicApi.replace(/\/$/, "");
  }
  return "http://localhost:8080/api";
}

function clearAuthCookies(res: NextResponse): NextResponse {
  res.cookies.delete("accessToken");
  res.cookies.delete("refreshToken");
  return res;
}

function allowOrLogin(request: NextRequest, isPublicOrGuest: boolean, clearCookies = false): NextResponse {
  const res = isPublicOrGuest
    ? NextResponse.next()
    : NextResponse.redirect(new URL("/login", request.url));
  return clearCookies ? clearAuthCookies(res) : res;
}

function applySetCookies(from: Response, to: NextResponse) {
  const cookies = typeof from.headers.getSetCookie === "function"
    ? from.headers.getSetCookie()
    : [];
  if (cookies.length > 0) {
    for (const cookie of cookies) {
      to.headers.append("set-cookie", cookie);
    }
    return;
  }
  const single = from.headers.get("set-cookie");
  if (single) {
    to.headers.set("set-cookie", single);
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const isPublicRoute = isRouteMatch(pathname, ROUTES.public);
  const isGuestRoute = isRouteMatch(pathname, ROUTES.guest);
  const isProtectedRoute = isRouteMatch(pathname, ROUTES.protected);
  const isPublicOrGuest = isPublicRoute || isGuestRoute;

  const decodedAccess = accessToken ? decodeToken(accessToken) : null;
  const hasValidAccess = Boolean(decodedAccess && !isTokenExpired(decodedAccess) && isValidRole(decodedAccess.role));

  // If access token is missing/expired/invalid, try refresh once when refreshToken exists
  if (!hasValidAccess && refreshToken) {
    try {
      const apiBaseUrl = getBackendApiUrl();
      const refreshResponse = await fetch(`${apiBaseUrl}/auth/refresh`, {
        method: "POST",
        headers: { cookie: request.headers.get("cookie") || "" },
      });

      if (refreshResponse.ok) {
        const res = NextResponse.next();
        applySetCookies(refreshResponse, res);

        // If refreshing while visiting /login or /register, route straight to dashboard
        if (isGuestRoute) {
          const setCookies = typeof refreshResponse.headers.getSetCookie === "function"
            ? refreshResponse.headers.getSetCookie()
            : [];
          const newAccess = setCookies
            .find((c) => c.startsWith("accessToken="))
            ?.split(";")[0]
            ?.slice("accessToken=".length);
          const refreshedPayload = newAccess ? decodeToken(newAccess) : null;
          if (refreshedPayload && isValidRole(refreshedPayload.role)) {
            const target = ROLE_DASHBOARD[refreshedPayload.role as RoleType];
            const redirectRes = NextResponse.redirect(new URL(target, request.url));
            applySetCookies(refreshResponse, redirectRes);
            return redirectRes;
          }
        }
        return res;
      }

      // Refresh token invalid/revoked -> clear dead cookies and NEVER loop on /login
      return allowOrLogin(request, isPublicOrGuest, true);
    } catch {
      // Backend unreachable or network error -> clear dead cookies if protected, never loop on /login
      return allowOrLogin(request, isPublicOrGuest, true);
    }
  }

  // No valid access token and no refresh attempt
  if (!hasValidAccess) {
    const hadStaleCookie = Boolean(accessToken);
    return allowOrLogin(request, isPublicOrGuest, hadStaleCookie);
  }

  const role = decodedAccess!.role as RoleType;
  const expectedRoute = ROLE_DASHBOARD[role];

  // Logged-in users visiting /login or /register go straight to their role dashboard
  if (isGuestRoute && expectedRoute) {
    const url = request.nextUrl.clone();
    url.pathname = expectedRoute;
    return NextResponse.redirect(url);
  }

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Wrong-role access on a protected route -> send straight to user's own dashboard
  if (isProtectedRoute && expectedRoute && !pathname.startsWith(expectedRoute)) {
    return NextResponse.redirect(new URL(expectedRoute, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/register",
    "/contact",
    "/pricing",
    "/jobs",
    "/jobs/:path*",
    "/job-seeker/:path*",
    "/recruiter/:path*",
    "/admin/:path*",
  ],
};
