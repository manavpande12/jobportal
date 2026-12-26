type ShareOptions = {
  title: string;
  text: string;
  url: string;
  initials?: string;
  avatarColor?: string;
};

export async function shareContent({
  title,
  text,
  url,
  initials,
  avatarColor = "#6366f1",
}: ShareOptions): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  const baseData: ShareData = { title, text, url };
  const shareData: ShareData = { ...baseData };

  // Optionally attach a circular initials avatar file if the browser supports file sharing
  if (initials && typeof document !== "undefined" && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.fillStyle = avatarColor;
        ctx.beginPath();
        ctx.arc(128, 128, 128, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 90px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(initials, 128, 128);

        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
        if (blob) {
          const file = new File([blob], "profile-avatar.png", { type: "image/png" });
          if (navigator.canShare?.({ files: [file] })) {
            shareData.files = [file];
          }
        }
      }
    } catch {
      // Ignore canvas/avatar generation errors and fall back to sharing without file
    }
  }

  // 1. Try native share (with optional file)
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);
      return "shared";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return "cancelled";
      }

      // 2. Retry native share without files (many browsers reject files + url together)
      if (shareData.files) {
        try {
          await navigator.share(baseData);
          return "shared";
        } catch (retryError) {
          if (retryError instanceof Error && retryError.name === "AbortError") {
            return "cancelled";
          }
        }
      }
    }
  }

  // 3. Fallback to copying link to clipboard (works on both HTTPS and plain HTTP LAN)
  const copied = await copyLink(url);
  return copied ? "copied" : "failed";
}

export async function copyLink(url: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    if (typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      return success;
    }
  } catch {
    return false;
  }

  return false;
}

export const getSocialShareUrl = (platform: string, url: string, title: string) => {
  const params = new URLSearchParams();
  switch (platform) {
    case "Facebook":
      params.set("u", url);
      return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;

    case "LinkedIn":
      params.set("url", url);
      return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;

    case "WhatsApp":
      params.set("text", `${title}\n${url}`);
      return `https://api.whatsapp.com/send?${params.toString()}`;

    case "X":
      params.set("url", url);
      params.set("text", title);
      return `https://x.com/intent/tweet?${params.toString()}`;

    case "Telegram":
      params.set("url", url);
      params.set("text", title);
      return `https://t.me/share/url?${params.toString()}`;

    default:
      return "";
  }
};
