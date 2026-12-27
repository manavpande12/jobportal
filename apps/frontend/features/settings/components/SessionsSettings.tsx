"use client";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { showApiError } from "@/common/utils/show-api-error";
import { format, formatDistanceToNow } from "date-fns";
import {
  CalendarClock,
  Clock,
  Globe,
  Laptop,
  LogOut,
  MapPin,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetActiveSessions,
  useRevokeOtherSessions,
  useRevokeSession,
} from "../hooks/useSettings";
import { DeviceType } from "../types/settings.types";

function getDeviceIcon(type: DeviceType | null) {
  switch (type) {
    case "MOBILE":
      return Smartphone;
    case "TABLET":
      return Tablet;
    case "DESKTOP":
      return Laptop;
    default:
      return Globe;
  }
}

export default function SessionsSettings() {
  const { data: sessions, isLoading } = useGetActiveSessions();
  const { mutateAsync: revokeOne, isPending: isRevokingOne } = useRevokeSession();
  const { mutateAsync: revokeOthers, isPending: isRevokingOthers } = useRevokeOtherSessions();

  const otherCount = sessions?.filter((s) => !s.current).length ?? 0;

  const handleRevoke = async (sessionId: string) => {
    try {
      const res = await revokeOne(sessionId);
      toast.success(res.message ?? "Session revoked. That device will be logged out immediately.");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleRevokeOthers = async () => {
    try {
      const res = await revokeOthers();
      toast.success(res.message ?? "All other sessions revoked.");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground">Devices &amp; Sessions</h2>
          <p className="text-sm text-muted-foreground">
            Active devices signed in to your account. Revoking a session logs that device out immediately.
          </p>
        </div>

        {otherCount > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isRevokingOthers || isRevokingOne}
            onClick={handleRevokeOthers}
            className="w-fit shrink-0 gap-1.5 text-xs text-destructive hover:bg-destructive/10"
          >
            <LogOut className="size-3.5" />
            Revoke others ({otherCount})
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : !sessions || sessions.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/40 p-8 text-center text-sm text-muted-foreground">
          No active sessions found.
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => {
            const Icon = getDeviceIcon(session.deviceType);
            const lastActive = session.lastUsedAt ?? session.createdAt;
            return (
              <div
                key={session.sessionId}
                className={`space-y-3 rounded-xl border p-4 transition-colors ${
                  session.current ? "border-success/30 bg-success/5" : "bg-card/40"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${
                        session.current ? "highlight-success" : "bg-background"
                      }`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-foreground">
                          {session.browser || "Unknown Browser"} on{" "}
                          {session.operatingSystem || "Unknown OS"}
                        </p>
                        {session.current && (
                          <Badge
                            variant="outline"
                            className="gap-1 highlight-success border text-[10px] font-semibold"
                          >
                            <ShieldCheck className="size-3" />
                            Current Device
                          </Badge>
                        )}
                        {session.deviceType && (
                          <Badge
                            variant="outline"
                            className="highlight-neutral border text-[10px] font-semibold"
                          >
                            {session.deviceType}
                          </Badge>
                        )}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        Device: <span className="font-medium text-foreground">{session.deviceName || "Desktop"}</span>
                      </p>
                    </div>
                  </div>

                  {!session.current && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isRevokingOne || isRevokingOthers}
                      onClick={() => handleRevoke(session.sessionId)}
                      className="w-fit shrink-0 gap-1.5 text-xs text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="size-3.5" />
                      Revoke
                    </Button>
                  )}
                </div>

                <Separator />

                {/* Detailed Metadata Grid */}
                <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide">IP Address</p>
                      <p className="truncate font-semibold text-foreground">
                        {!session.ipAddress
                          ? "Unknown"
                          : session.ipAddress === "0:0:0:0:0:0:0:1" ||
                              session.ipAddress === "::1" ||
                              session.ipAddress === "127.0.0.1"
                            ? "127.0.0.1 (localhost)"
                            : session.ipAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="size-3.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide">Last Active</p>
                      <p className="truncate font-semibold text-foreground">
                        {lastActive
                          ? formatDistanceToNow(new Date(lastActive), { addSuffix: true })
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CalendarClock className="size-3.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide">Signed In</p>
                      <p className="truncate font-semibold text-foreground">
                        {session.createdAt
                          ? format(new Date(session.createdAt), "dd MMM yyyy, hh:mm a")
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ShieldCheck className="size-3.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide">Expires</p>
                      <p className="truncate font-semibold text-foreground">
                        {session.expiryDate
                          ? format(new Date(session.expiryDate), "dd MMM yyyy")
                          : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
