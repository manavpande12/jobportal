import { ImageResponse } from "next/og";

export const alt = "JobXpa - Find Verified Jobs & Apply in One Click";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1020 0%, #111827 55%, #172554 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top brand mark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #15339c 0%, #1d4ed8 55%, #2563eb 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="46" height="40" viewBox="0 0 88 76" fill="none">
              <polygon points="0,76 28,76 88,0 60,0" fill="#FFFFFF" />
              <polygon points="0,0 28,0 40.4,15.71 26.4,33.44" fill="#FFFFFF" />
              <polygon points="88,76 60,76 47.6,60.29 61.6,42.56" fill="#FFFFFF" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px" }}>
            <span>Job</span>
            <span style={{ color: "#60a5fa" }}>X</span>
            <span>pa</span>
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 960 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 900, lineHeight: 1.08, letterSpacing: "-2px" }}>
            <span>Find Verified Jobs.</span>
            <span style={{ color: "#60a5fa" }}>Apply in One Click.</span>
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1", lineHeight: 1.35 }}>
            No fake listings. Upload your resume once and apply to top remote, tech, and global companies in seconds.
          </div>
        </div>

        {/* Footer badges */}
        <div style={{ display: "flex", gap: 16, fontSize: 20, color: "#93c5fd" }}>
          <div style={{ padding: "8px 18px", borderRadius: 999, background: "rgba(37, 99, 235, 0.25)" }}>
            Verified Companies
          </div>
          <div style={{ padding: "8px 18px", borderRadius: 999, background: "rgba(37, 99, 235, 0.25)" }}>
            Remote &amp; Global Roles
          </div>
          <div style={{ padding: "8px 18px", borderRadius: 999, background: "rgba(37, 99, 235, 0.25)" }}>
            Early Access Jobs
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
