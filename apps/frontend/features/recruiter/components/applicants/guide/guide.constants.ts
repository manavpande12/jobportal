export const GUIDE_STORAGE_KEY = "jobxpa_applicants_guide_seen";

export type GuideSlideId = "match" | "profile" | "status" | "mail";

export type GuideSlide = {
  id: GuideSlideId;
  badge: string;
  title: string;
  caption: string;
  description: string;
};

export const GUIDE_SLIDES: ReadonlyArray<GuideSlide> = [
  {
    id: "match",
    badge: "Filter",
    title: "Spot Top Matches",
    caption: "Sort by Skill Match % & Featured badge.",
    description:
      "Every card scores candidate skills against your job post so you can shortlist the strongest fits first.",
  },
  {
    id: "profile",
    badge: "Resume",
    title: "Review Profile & PDF",
    caption: "Open full skills & resume in one click.",
    description:
      "Preview the resume inline in A4 or Fit Width, zoom in for details, or download a copy anytime.",
  },
  {
    id: "status",
    badge: "No Auto-Email",
    title: "Update Status Only",
    caption: "Status updates dashboard - no email is sent.",
    description:
      "Moving a candidate to Shortlisted, Hired, or Rejected only updates their dashboard status - it never emails them automatically.",
  },
  {
    id: "mail",
    badge: "Contact",
    title: "Email for Interviews",
    caption: "Use Send Mail for calls, offers, or feedback.",
    description:
      "Send interview invites, meeting links, or hiring decisions directly from your own email app whenever you are ready.",
  },
];
