"use client";

import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { useGetUser } from "@/common/hooks/useUser";
import { RoleType } from "@/common/types/role.types";
import { showApiError } from "@/common/utils/show-api-error";
import { useLogout } from "@/features/auth/hooks/useAuth";
import { LogOut, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDeleteOwnAccount } from "../hooks/useSettings";

export default function AccountSettings() {
  const { data: user } = useGetUser();
  const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();
  const { mutateAsync: deleteAccount, isPending: isDeleting } = useDeleteOwnAccount();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const isAdmin = user?.role === RoleType.ADMIN;

  const handleLogout = async () => {
    try {
      const res = await logout();
      toast.success(res.message ?? "Logged out successfully.");
      window.location.assign("/login");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await deleteAccount();
      toast.success(res.message ?? "Account deleted successfully.");
      setDeleteOpen(false);
      window.location.assign("/");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-foreground">Account</h2>
        <p className="text-sm text-muted-foreground">
          Manage your session and account lifecycle.
        </p>
      </div>

      {/* Sign Out Card */}
      <div className="flex flex-col gap-3 rounded-xl border bg-card/40 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Sign out</p>
          <p className="text-xs text-muted-foreground">
            Sign out of your account on this device ({user?.email}).
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={isLoggingOut}
          onClick={handleLogout}
          className="w-fit gap-1.5"
        >
          <LogOut className="size-4" />
          {isLoggingOut ? "Signing out..." : "Sign Out"}
        </Button>
      </div>

      {/* Danger Zone (non-admin only) */}
      {!isAdmin && (
        <div className="flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-destructive">Delete Account</p>
            <p className="text-xs text-muted-foreground">
              Permanently deactivate your account and revoke all active sessions.
            </p>
          </div>
          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={() => setDeleteOpen(true)}
            className="w-fit gap-1.5"
          >
            <Trash2 className="size-4" />
            Delete Account
          </Button>

          <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <DialogContent className="bg-background sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Delete your account?</DialogTitle>
                <DialogDescription>
                  This will deactivate your account ({user?.email}) and sign you out from all devices.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isDeleting}
                  onClick={() => setDeleteOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={isDeleting}
                  onClick={handleDelete}
                >
                  {isDeleting ? "Deleting..." : "Confirm Delete"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}
