"use client";

import ProfileMenu from "@/common/components/profile-menu";
import RouteTitle from "@/common/components/route-title";
import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useGetUser } from "@/common/hooks/useUser";
import { useIsMobile } from "@/common/hooks/useMobile";
import { cn } from "@/common/lib/utils";
import { useSidebar } from "@/common/provider/SidebarProvider";
import { RoleType } from "@/common/types/role.types";
import { ChevronLeft, PanelLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { shouldShowBackButton } from "./nav.constants";
import { useScrolled } from "./useNavState";

type DashboardNavProps = {
  role: RoleType;
  rootPath: string;
};

export default function DashboardNav({ role, rootPath }: DashboardNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const scrolled = useScrolled(8);
  const isMobile = useIsMobile();
  const { open: sidebarOpen, setOpen: setSidebarOpen } = useSidebar();
  const { data: user, isLoading } = useGetUser();

  const isAuthorized = !isLoading && user?.role === role;
  const showBack = shouldShowBackButton(pathname, role, rootPath);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(rootPath);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 flex h-16 w-full shrink-0 items-center justify-between gap-3 border-b px-3 backdrop-blur-md transition-all duration-200 lg:sticky lg:inset-auto lg:top-0",
        scrolled
          ? "bg-background/95 shadow-sm supports-backdrop-filter:bg-background/85"
          : "bg-background/80 supports-backdrop-filter:bg-background/65"
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        {/* Sidebar Panel Opener (mobile only; desktop rail always shows its toggle) */}
        {isMobile && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            className="size-9 shrink-0 rounded-full transition-transform hover:scale-95 sm:size-10"
          >
            <PanelLeft className="size-4 text-muted-foreground sm:size-5" />
          </Button>
        )}

        {/* Back Button (only shown on nested sub-pages) */}
        {showBack && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleBack}
            aria-label="Go back"
            className="size-9 shrink-0 rounded-full transition-transform hover:scale-95 sm:size-10"
          >
            <ChevronLeft className="size-4 text-muted-foreground sm:size-5" />
          </Button>
        )}

        <div className="min-w-0 truncate">
          <RouteTitle role={role} />
        </div>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2">
        {isLoading ? (
          <Skeleton className="size-9 rounded-full sm:size-10" />
        ) : (
          isAuthorized && <ProfileMenu role={role} />
        )}
      </div>
    </header>
  );
}
