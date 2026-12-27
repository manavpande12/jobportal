"use client";

import { useGetUser } from "@/common/hooks/useUser";
import { cn } from "@/common/lib/utils";
import { RoleType } from "@/common/types/role.types";
import { Bell, Laptop, Lock, LucideIcon, Palette, UserCog } from "lucide-react";
import { useState } from "react";
import { SettingTabId } from "../types/settings.types";
import AccountSettings from "./AccountSettings";
import AppearanceSettings from "./AppearanceSettings";
import NotificationSettings from "./NotificationSettings";
import SecuritySettings from "./SecuritySettings";
import SessionsSettings from "./SessionsSettings";

type TabDef = {
  id: SettingTabId;
  label: string;
  Icon: LucideIcon;
  hideForAdmin?: boolean;
};

const TABS: TabDef[] = [
  { id: "appearance", label: "Appearance", Icon: Palette },
  { id: "notifications", label: "Notifications", Icon: Bell },
  { id: "sessions", label: "Devices & Sessions", Icon: Laptop },
  { id: "security", label: "Password", Icon: Lock, hideForAdmin: true },
  { id: "account", label: "Account", Icon: UserCog },
];

export default function SettingsShell() {
  const { data: user } = useGetUser();
  const isAdmin = user?.role === RoleType.ADMIN;
  const visibleTabs = TABS.filter((tab) => !(tab.hideForAdmin && isAdmin));

  const [activeTab, setActiveTab] = useState<SettingTabId>("appearance");

  const resolvedTab: SettingTabId =
    activeTab === "security" && isAdmin ? "appearance" : activeTab;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm md:min-h-[calc(100vh-7rem)] md:flex-row">
      {/* Left Vertical Tabs (horizontal pills on mobile) */}
      <aside className="shrink-0 border-b bg-card/30 p-3 md:w-60 md:border-b-0 md:border-r md:p-4">
        <p className="mb-3 hidden px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground md:block">
          Settings
        </p>
        <nav className="flex gap-1 overflow-x-auto scrollbar-none md:flex-col">
          {visibleTabs.map((tab) => {
            const active = resolvedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                  active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                )}
              >
                <tab.Icon className="size-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right Content Panel */}
      <section className="min-w-0 flex-1 p-5 sm:p-6 md:p-8">
        {resolvedTab === "appearance" && <AppearanceSettings />}
        {resolvedTab === "notifications" && <NotificationSettings />}
        {resolvedTab === "sessions" && <SessionsSettings />}
        {resolvedTab === "security" && !isAdmin && <SecuritySettings />}
        {resolvedTab === "account" && <AccountSettings />}
      </section>
    </div>
  );
}
