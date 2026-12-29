"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

const LIGHT_ICON = "/brand/jobxpa-icon-light.svg";
const DARK_ICON = "/brand/jobxpa-icon-dark.svg";

export default function DynamicFavicon() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!resolvedTheme) return;
    const iconHref = resolvedTheme === "dark" ? DARK_ICON : LIGHT_ICON;

    const iconLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]'
    );

    if (iconLinks.length === 0) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = iconHref;
      document.head.appendChild(link);
      return;
    }

    iconLinks.forEach((link) => {
      link.removeAttribute("media");
      if (link.getAttribute("href") !== iconHref) {
        link.href = iconHref;
      }
      if (link.rel === "icon" && link.type !== "image/svg+xml") {
        link.type = "image/svg+xml";
      }
    });
  }, [resolvedTheme]);

  return null;
}
