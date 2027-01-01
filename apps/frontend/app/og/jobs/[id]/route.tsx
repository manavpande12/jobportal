import { ImageResponse } from "next/og";
import { OgBrandMark } from "@/common/components/og/OgBrandMark";
import { stripHtml } from "@/common/lib/seo";
import { getJobById } from "@/features/jobs/services/jobs.service";

const SIZE = { width: 1200, height: 630 };

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;

  let jobTitle = "Verified Job Opportunity";
  let companyName = "Hiring on JobXpa";
  let description = "Explore verified roles and apply in one click on JobXpa.";
  let skills: string[] = [];

  try {
    const res = await getJobById(id).catch(() => null);
    const job = res?.data;
    if (job) {
      jobTitle = job.title || jobTitle;
      companyName = job.companyName || companyName;
      description = stripHtml(job.description || "", 140) || description;
      skills = (job.skills ?? []).slice(0, 4).map((s) => s.name);
    }
  } catch {
    // Keep clean fallback card if backend is unavailable
  }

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
              background: "rgba(34, 197, 94, 0.2)",
              border: "1px solid rgba(74, 222, 128, 0.45)",
              color: "#86efac",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Hiring Now
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1020 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#60a5fa" }}>
            {companyName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-1.8px",
            }}
          >
            {jobTitle.length > 68 ? `${jobTitle.slice(0, 67)}…` : jobTitle}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1", lineHeight: 1.35 }}>
            {description}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {skills.map((skill) => (
              <div
                key={skill}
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
                {skill}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
              color: "#ffffff",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Apply on JobXpa →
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
