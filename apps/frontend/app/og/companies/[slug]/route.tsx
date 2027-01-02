import { ImageResponse } from "next/og";
import { OgBrandMark } from "@/common/components/og/OgBrandMark";
import { getPublicCompanyBySlug } from "@/features/company/services/company.service";

const SIZE = { width: 1200, height: 630 };

type Context = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;

  let companyName = "Verified Company";
  let headline = "Explore verified open positions and career opportunities on JobXpa.";
  let chips: string[] = [];

  try {
    const res = await getPublicCompanyBySlug(slug).catch(() => null);
    const company = res?.data;
    if (company) {
      companyName = company.name || companyName;
      headline = company.headline || headline;
      chips = [
        company.industry,
        company.companySize ? `${company.companySize} employees` : null,
        company.foundedYear ? `Est. ${company.foundedYear}` : null,
      ].filter((v): v is string => Boolean(v));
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
            Verified Company
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1020 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-1.8px",
            }}
          >
            {companyName.length > 48 ? `${companyName.slice(0, 47)}…` : companyName}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1", lineHeight: 1.35 }}>
            {headline.length > 130 ? `${headline.slice(0, 129)}…` : headline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {chips.map((chip) => (
              <div
                key={chip}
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
                {chip}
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
            Explore Open Roles →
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
