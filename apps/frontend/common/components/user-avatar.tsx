"use client";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useGetUser } from "../hooks/useUser";

const UserAvatar = () => {
  const { data, isLoading, isError } = useGetUser();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [data?.profilePictureUrl]);

  const showImage = Boolean(data?.profilePictureUrl && !imgFailed);

  return (
    <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full gradient-background sm:size-10">
      {!data || isLoading ? (
        <Loader2 className="size-4 animate-spin text-white" />
      ) : isError ? (
        <AlertTriangle className="size-4 text-white" />
      ) : showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.profilePictureUrl!}
          alt={`${data.firstName} ${data.lastName}`.trim()}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-xs font-semibold text-white sm:text-sm">
          {(data.firstName.charAt(0) + data.lastName.charAt(0)).toUpperCase()}
        </span>
      )}
    </div>
  );
};

export default UserAvatar;
