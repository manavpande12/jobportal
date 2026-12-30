"use client";

import { useEffect, useState } from "react";
import { getColorFromText, hsl } from "../constants/color";
import { cn } from "../lib/utils";

type InitialsAvatarProps = {
  name: string | null;
  src?: string | null;
  size?: "s" | "m" | "l";
  className?: string;
};

const SIZE_MAP = {
  l: { dim: 111, font: 34 },
  m: { dim: 44, font: 16 },
  s: { dim: 22, font: 8 },
} as const;

export default function InitialsAvatar({
  name,
  src,
  size = "l",
  className,
}: InitialsAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const clr = getColorFromText(name ?? "");
  const initials = name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const { dim, font } = SIZE_MAP[size];
  const showImage = Boolean(src && !imgFailed);

  return (
    <div
      style={{
        width: dim,
        height: dim,
        backgroundColor: showImage ? undefined : hsl(clr),
        fontSize: font,
      }}
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full border text-white tracking-widest",
        className
      )}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src!}
          alt={name || "User avatar"}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <strong>{initials}</strong>
      )}
    </div>
  );
}
