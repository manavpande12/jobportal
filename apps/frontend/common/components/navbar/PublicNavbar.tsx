"use client";

import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import JobXpaLogo from "@/common/components/jobxpa-logo";
import ThemeToggle from "@/common/components/theme-toggle";
import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useGetUser } from "@/common/hooks/useUser";
import { RoleType } from "@/common/types/role.types";
import { cn } from "@/common/lib/utils";
import GetStartedMenu from "./GetStartedMenu";
import MobileNavDrawer from "./MobileNavDrawer";
import { DASHBOARD_BY_ROLE, isNavRouteActive, PUBLIC_ROUTES } from "./nav.constants";
import { useEscapeKey, useScrolled } from "./useNavState";

export type PublicNavbarProps = {
  isTabs?: boolean;
};

export default function PublicNavbar({ isTabs = true }: PublicNavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(8);
  const { data: user, isLoading } = useGetUser();
  const showThemeToggle =
    isTabs && PUBLIC_ROUTES.some((item) => isNavRouteActive(pathname, item.url));

  const dashboardUrl = user
    ? (DASHBOARD_BY_ROLE[user.role as RoleType] ?? "/job-seeker")
    : "/login";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEscapeKey(open, () => setOpen(false));

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 h-16 border-b backdrop-blur-md transition-all duration-200",
          scrolled
            ? "bg-background/95 shadow-sm supports-backdrop-filter:bg-background/85"
            : "bg-background/80 supports-backdrop-filter:bg-background/65"
        )}
      >
        <div className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="JobXpa Home">
            <JobXpaLogo />
          </Link>

          {isTabs && (
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-1 rounded-full border bg-card/70 p-1 shadow-xs"
            >
              {PUBLIC_ROUTES.map((item) => {
                const active = isNavRouteActive(pathname, item.url);
                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                      active
                        ? "highlight-brand"
                        : "text-muted-foreground hover:bg-background hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {showThemeToggle && <ThemeToggle className="size-9 shrink-0 sm:size-10" />}

            {isTabs && (
              <>
                {isLoading ? (
                  <Skeleton className="h-9 w-28 rounded-full sm:h-10 sm:w-32" />
                ) : user ? (
                  <Link
                    href={dashboardUrl}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full gradient-background px-4 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 sm:h-10 sm:px-5"
                  >
                    <span>Dashboard</span>
                    <ArrowRight className="hidden size-3.5 sm:inline" />
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="hidden sm:inline-flex h-9 items-center justify-center rounded-full px-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-card lg:h-10"
                    >
                      Sign In
                    </Link>
                    <GetStartedMenu />
                  </>
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  onClick={() => setOpen((prev) => !prev)}
                  className="size-9 rounded-full md:hidden"
                >
                  {open ? <X className="size-4" /> : <Menu className="size-4" />}
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {open && isTabs && (
        <MobileNavDrawer
          pathname={pathname}
          isAuthenticated={Boolean(user)}
          dashboardUrl={dashboardUrl}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
