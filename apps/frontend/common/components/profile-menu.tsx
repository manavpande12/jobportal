"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  CreditCard,
  Crown,
  Loader2,
  LogOut,
  Moon,
  Settings,
  Sparkles,
  Sun,
} from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/common/components/ui/popover";
import { Switch } from "@/common/components/ui/switch";
import UserAvatar from "@/common/components/user-avatar";
import { useGetUser } from "@/common/hooks/useUser";
import { RoleType } from "@/common/types/role.types";
import { useLogout } from "@/features/auth/hooks/useAuth";
import { useGetSubscription } from "@/features/subscription/user-subscription/hooks/useUserSubscription";
import { SubscriptionStatus } from "@/features/subscription/user-subscription/types/user-subscription.types";

const SETTINGS_PATH: Record<RoleType, string> = {
  [RoleType.JOB_SEEKER]: "/job-seeker/settings",
  [RoleType.RECRUITER]: "/recruiter/settings",
  [RoleType.ADMIN]: "/admin/settings",
};

type ProfileMenuProps = {
  role: RoleType;
};

export default function ProfileMenu({ role }: ProfileMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { data: user } = useGetUser();
  const { mutateAsync: logout, isPending: loggingOut } = useLogout();
  const isAdmin = role === RoleType.ADMIN;
  const { data: subscriptions = [] } = useGetSubscription(!isAdmin);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!user) return null;

  const isDark = mounted && resolvedTheme === "dark";
  const activeSubscription = subscriptions.find((s) => s.status === SubscriptionStatus.Active);
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  const handleLogout = async () => {
    try {
      await logout();
      setOpen(false);
      router.push("/login");
    } catch {
      // handled by mutation
    }
  };

  const close = () => setOpen(false);
  const itemClass =
    "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-foreground/90 transition-colors hover:bg-muted/80 hover:text-foreground";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Open profile menu"
          className="rounded-full outline-none transition-transform hover:scale-95 focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer"
        >
          <UserAvatar />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-2xl border-0 bg-popover p-2 shadow-xl space-y-1.5! gap-0!"
      >
        {/* User Header */}
        <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
          <UserAvatar />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold leading-tight text-foreground">{fullName}</p>
            <p className="truncate text-xs text-muted-foreground mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Current Plan */}
        {!isAdmin && (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/60 px-3 py-2">
            <div className="min-w-0 flex items-center gap-2">
              <Crown className="size-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground leading-none">
                  Plan
                </p>
                <p className="truncate text-xs font-semibold mt-0.5">
                  {activeSubscription ? activeSubscription.planName : "Free Plan"}
                </p>
              </div>
            </div>
            <Badge
              variant={activeSubscription ? "default" : "secondary"}
              className="shrink-0 rounded-full px-2 py-0 text-[10px] text-white!"
            >
              {activeSubscription ? "Active" : "Free"}
            </Badge>
          </div>
        )}

        {/* Navigation Links */}
        <div className="space-y-0.5 pt-0.5">
          {!isAdmin && (
            <>
              <Link href="/pricing" onClick={close} className={itemClass}>
                <Sparkles className="size-4 text-muted-foreground" />
                <span>Pricing Plans</span>
              </Link>
              <Link href="/job-seeker/subscriptions" onClick={close} className={itemClass}>
                <CreditCard className="size-4 text-muted-foreground" />
                <span>Subscriptions</span>
              </Link>
            </>
          )}

          <Link href={SETTINGS_PATH[role]} onClick={close} className={itemClass}>
            <Settings className="size-4 text-muted-foreground" />
            <span>Settings</span>
          </Link>

          <div className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium text-foreground/90">
            <div className="flex items-center gap-2.5">
              {isDark ? (
                <Moon className="size-4 text-muted-foreground" />
              ) : (
                <Sun className="size-4 text-muted-foreground" />
              )}
              <span>Dark Mode</span>
            </div>
            <Switch
              checked={isDark}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              aria-label="Toggle dark mode"
            />
          </div>
        </div>

        {/* Logout */}
        <div className="pt-0.5">
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-60 cursor-pointer"
          >
            {loggingOut ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <LogOut className="size-4" />
            )}
            <span>{loggingOut ? "Logging out..." : "Log out"}</span>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
