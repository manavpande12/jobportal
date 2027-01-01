/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { OgBrandMark } from "@/common/components/og/OgBrandMark";
import { getRoleById } from "@/common/services/user.service";
import { RoleType } from "@/common/types/role.types";
import { getJobSeekerPublicProfile } from "@/features/jobseeker/services/jobseeker.service";
import { getRecruiterPublicProfile } from "@/features/recruiter/services/recruiter.service";

const SIZE = { width: 1200, height: 630 };

type Context = {
  params: Promise<{ id: string }>;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "JX";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

async function fetchSafeAvatarDataUri(url: string | null): Promise<string | null> {
  if (!url || !url.startsWith("https://")) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const type = res.headers.get("content-type")?.split(";")[0]?.trim() || "";
    if (type !== "image/png" && type !== "image/jpeg") return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    return `data:${type};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;

  let fullName = "JobXpa Member";
  let subtitle = "Verified profile on JobXpa";
  let roleLabel = "Profile";
  let avatarUrl: string | null = null;
  let tags: string[] = [];

  try {
    const roleRes = await getRoleById(id).catch(() => null);
    const role = roleRes?.data;

    if (role === RoleType.JOB_SEEKER) {
      const res = await getJobSeekerPublicProfile(id).catch(() => null);
      const p = res?.data;
      if (p) {
        fullName = `${p.firstName ?? ""} ${p.lastName ?? ""}`.trim() || "Candidate";
        subtitle = p.headline || "Job Seeker on JobXpa";
        roleLabel = p.featured ? "Featured Candidate" : "Candidate";
        avatarUrl = p.profilePictureUrl || null;
        tags = (p.skills ?? []).slice(0, 4).map((s) => s.name);
      }
    } else if (role === RoleType.RECRUITER) {
      const res = await getRecruiterPublicProfile(id).catch(() => null);
      const p = res?.data;
      if (p) {
        fullName = `${p.firstName ?? ""} ${p.lastName ?? ""}`.trim() || "Recruiter";
        subtitle = p.companyName
          ? `${p.designation || "Recruiter"} at ${p.companyName}`
          : p.designation || "Talent Recruiter on JobXpa";
        roleLabel = "Recruiter";
        avatarUrl = p.profilePictureUrl || null;
        tags = [p.companyName, p.companyIndustry].filter((v): v is string => Boolean(v));
      }
    }
  } catch {
    // Keep clean fallback card if backend is unavailable
  }

  const safeAvatar = await fetchSafeAvatarDataUri(avatarUrl);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: "linear-gradient(135deg, #0b1020 0%, #111827 55%, #172554 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <OgBrandMark />
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(37, 99, 235, 0.25)",
              border: "1px solid rgba(96, 165, 250, 0.4)",
              color: "#93c5fd",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {roleLabel}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          {safeAvatar ? (
            <img
              src={safeAvatar}
              alt={fullName}
              width={168}
              height={168}
              style={{
                width: 168,
                height: 168,
                borderRadius: 9999,
                objectFit: "cover",
                border: "4px solid rgba(96, 165, 250, 0.7)",
              }}
            />
          ) : (
            <div
              style={{
                width: 168,
                height: 168,
                borderRadius: 9999,
                background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
                border: "4px solid rgba(147, 197, 253, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 64,
                fontWeight: 900,
                color: "#ffffff",
              }}
            >
              {getInitials(fullName)}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 820 }}>
            <div
              style={{
                display: "flex",
                fontSize: 58,
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-1.5px",
              }}
            >
              {fullName}
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1", lineHeight: 1.3 }}>
              {subtitle.length > 90 ? `${subtitle.slice(0, 89)}…` : subtitle}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  color: "#e2e8f0",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 600, color: "#93c5fd" }}>
            jobxpa.com
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
    }
  );
}
