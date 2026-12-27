"use client";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Switch } from "@/common/components/ui/switch";
import { Bell, BellRing, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  getNotificationPermission,
  isPushEnabledLocally,
  isPushSupported,
  requestPushPermission,
  sendBrowserNotification,
  setPushEnabledLocally,
} from "../utils/notifications";

export default function NotificationSettings() {
  const [supported, setSupported] = useState(true);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setSupported(isPushSupported());
    const perm = getNotificationPermission();
    setPermission(perm);
    setEnabled(perm === "granted" && isPushEnabledLocally());
  }, []);

  const handleToggle = async (checked: boolean) => {
    if (!supported) {
      toast.error("Push notifications are not supported in this browser.");
      return;
    }

    if (!checked) {
      setPushEnabledLocally(false);
      setEnabled(false);
      toast.success("Push notifications paused.");
      return;
    }

    if (permission === "granted") {
      setPushEnabledLocally(true);
      setEnabled(true);
      toast.success("Push notifications enabled.");
      return;
    }

    const result = await requestPushPermission();
    setPermission(result);
    if (result === "granted") {
      setEnabled(true);
      toast.success("Push notifications enabled!");
      sendBrowserNotification("JobPortal", "Push notifications are now active on this device.");
    } else if (result === "denied") {
      setEnabled(false);
      toast.error("Notifications blocked by browser. Enable them in browser site settings.");
    }
  };

  const handleTest = () => {
    if (!enabled || permission !== "granted") {
      toast.error("Enable push notifications first to send a test.");
      return;
    }
    const ok = sendBrowserNotification(
      "JobPortal Test Alert",
      "Your push notifications are working perfectly!"
    );
    if (ok) {
      toast.success("Test notification sent!");
    } else {
      toast.error("Unable to display notification.");
    }
  };

  const statusBadge =
    permission === "granted" && enabled
      ? { label: "Enabled", className: "highlight-success border" }
      : permission === "denied"
        ? { label: "Blocked", className: "highlight-destructive border" }
        : permission === "unsupported"
          ? { label: "Unsupported", className: "highlight-neutral border" }
          : { label: "Off", className: "highlight-neutral border" };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-foreground">Notifications</h2>
        <p className="text-sm text-muted-foreground">
          Manage browser push alerts for applications, approvals, and job updates.
        </p>
      </div>

      <div className="space-y-4 rounded-xl border bg-card/40 p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg highlight-brand">
              <BellRing className="size-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold">Browser Push Notifications</p>
                <Badge variant="outline" className={`text-[10px] font-semibold ${statusBadge.className}`}>
                  {statusBadge.label}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Receive instant desktop alerts when someone applies, changes status, or updates your company.
              </p>
            </div>
          </div>

          <Switch checked={enabled} disabled={!supported} onCheckedChange={handleToggle} />
        </div>

        <Separator />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Bell className="size-3.5 shrink-0" />
            <span>
              {permission === "denied"
                ? "Permission denied — allow notifications in your browser address bar."
                : "Send a quick test alert to verify delivery on this device."}
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleTest}
            disabled={!enabled || permission !== "granted"}
            className="shrink-0 gap-1.5 text-xs"
          >
            <Send className="size-3.5" />
            Send Test
          </Button>
        </div>
      </div>
    </div>
  );
}
