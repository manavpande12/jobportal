"use client";

import { Card, CardContent } from "@/common/components/ui/card";
import { CalendarDays, Clock, Mail, ShieldCheck, User } from "lucide-react";
import { format } from "date-fns";
import { getColorFromText, hsl } from "@/common/constants/color";
import InitialsAvatar from "@/common/components/initials-avatar";
import { Separator } from "@/common/components/ui/separator";
import { Badge } from "@/common/components/ui/badge";
import { UserInfoResponse } from "../../types/admin.types";
import { FormatRoleLabel } from "@/common/types/role.types";
import { Button } from "@/common/components/ui/button";
import { useRouter } from "next/navigation";
import UserDeletionUpdate from "./UserDeletionUpdate";
import UserSkeleton from "./UserSkeleton";

type Props = {
  data: UserInfoResponse[];
  loading: boolean;
};

export default function UserCard({ data, loading }: Props) {
  const router = useRouter();
  if (loading) {
    return <UserSkeleton />;
  }

  if (!data.length) {
    return <div>No users found.</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {data.map((user) => {
        const fullName = `${user.firstName} ${user.lastName}`;
        const clr = getColorFromText(fullName);

        const boxClr = {
          backgroundColor: hsl(clr, 0.05),
          borderColor: hsl(clr, 0.1),
          color: hsl(clr),
        };

        return (
          <Card key={user.id} className="relative overflow-hidden border bg-background p-0 shadow-sm transition-all duration-300 hover:shadow-xl">
            <CardContent className="relative z-10 flex w-full flex-col items-center gap-3 p-4">
              {/* Name & Avatar */}
              <div className="flex w-full items-center gap-3">
                <InitialsAvatar name={fullName} src={user.profilePictureUrl} size="l" />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-bold">{fullName}</h2>
                  <Badge style={boxClr} className="mt-1">
                    <ShieldCheck className="size-3" />
                    {FormatRoleLabel(user.role)}
                  </Badge>
                </div>
              </div>

              <Separator className="w-full" />

              {/* Email */}
              <div className="flex w-full items-center gap-2">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted">
                  <Mail className="size-4 text-muted-foreground" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Email</p>
                  <p className="truncate text-sm font-semibold">{user.email}</p>
                </div>
              </div>
              <div className="flex gap-2 w-full">
                {/* Created At */}
                <div className="flex w-full items-center gap-2">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted">
                    <CalendarDays className="size-4 text-muted-foreground" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Joined On</p>
                    <p className="text-sm font-semibold">{user.createdAt ? format(new Date(user.createdAt), "dd MMM yy") : "-"}</p>
                  </div>
                </div>
                {/* Updated At */}
                <div className="flex w-full items-center gap-2">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted">
                    <Clock className="size-4 text-muted-foreground" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Updated On</p>
                    <p className="text-sm font-semibold">{user.updatedAt ? format(new Date(user.updatedAt), "dd MMM yy") : "-"}</p>
                  </div>
                </div>
              </div>
              <Separator className="w-full" />

              {/* Status */}
              <div className="flex w-full flex-row gap-2">
                <Button
                  onClick={() => router.push(`/profile/${user.id}`)}
                  variant="outline"
                  style={{ backgroundColor: hsl(clr) }}
                  className="w-full text-white hover:text-white flex-2"
                >
                  <User className="size-4 shrink-0" />
                  <span className="truncate">View Profile</span>
                </Button>
                <div className="flex-1">
                  <UserDeletionUpdate id={user.id} deleted={user.deleted} />
                </div>
              </div>
            </CardContent>

            {/* Colored blur */}
            <div
              style={{
                background: `radial-gradient(circle, ${hsl(clr, 0.15)} 0%, transparent 60%)`,
              }}
              className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full blur-3xl"
            />
          </Card>
        );
      })}
    </div>
  );
}
