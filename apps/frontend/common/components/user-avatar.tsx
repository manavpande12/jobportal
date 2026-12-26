"use client";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useGetUser } from "../hooks/useUser";

const UserAvatar = () => {
  const { data, isLoading, isError } = useGetUser();

  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-full gradient-background sm:size-10">
      {!data || isLoading ? (
        <Loader2 className="size-4 animate-spin text-white" />
      ) : isError ? (
        <AlertTriangle className="size-4 text-white" />
      ) : (
        <span className="text-xs font-semibold text-white sm:text-sm">
          {(data.firstName.charAt(0) + data.lastName.charAt(0)).toUpperCase()}
        </span>
      )}
    </div>
  );
};

export default UserAvatar;
