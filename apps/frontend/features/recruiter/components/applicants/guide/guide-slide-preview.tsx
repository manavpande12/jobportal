"use client";

import { GuideSlideId } from "./guide.constants";
import { MailPreview } from "./previews/mail-preview";
import { MatchPreview } from "./previews/match-preview";
import { ProfilePreview } from "./previews/profile-preview";
import { StatusPreview } from "./previews/status-preview";

export function GuideSlidePreview({ id }: { id: GuideSlideId }) {
  switch (id) {
    case "match":
      return <MatchPreview />;
    case "profile":
      return <ProfilePreview />;
    case "status":
      return <StatusPreview />;
    case "mail":
      return <MailPreview />;
  }
}
