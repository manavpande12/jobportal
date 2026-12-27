"use client";

import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { showApiError } from "@/common/utils/show-api-error";
import { Eye, EyeOff, Lock } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { useChangePassword } from "../hooks/useSettings";

export default function SecuritySettings() {
  const { mutateAsync, isPending } = useChangePassword();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (currentPassword.length < 8 || newPassword.length < 8) {
      toast.error("Passwords must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    try {
      const res = await mutateAsync({ currentPassword, newPassword });
      toast.success(res.message ?? "Password changed. Please sign in again.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      window.location.assign("/login");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-foreground">Change Password</h2>
        <p className="text-sm text-muted-foreground">
          Updating your password will sign you out of all active devices.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-md space-y-4 rounded-xl border bg-card/40 p-4">
        <div className="space-y-1.5">
          <Label htmlFor="current-password">Current Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="current-password"
              type={show ? "text" : "password"}
              disabled={isPending}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              autoComplete="current-password"
              className="h-10 pl-9 pr-10 bg-background"
            />
            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="new-password">New Password</Label>
          <Input
            id="new-password"
            type={show ? "text" : "password"}
            disabled={isPending}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            className="h-10 bg-background"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm-password">Confirm New Password</Label>
          <Input
            id="confirm-password"
            type={show ? "text" : "password"}
            disabled={isPending}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            autoComplete="new-password"
            className="h-10 bg-background"
          />
        </div>

        <Button
          type="submit"
          disabled={isPending || !currentPassword || !newPassword || !confirmPassword}
          className="h-10 w-full gradient-background font-semibold text-white hover:opacity-95 hover:text-white"
        >
          {isPending ? <ButtonSpinner className="text-white" /> : "Update Password"}
        </Button>
      </form>
    </div>
  );
}
