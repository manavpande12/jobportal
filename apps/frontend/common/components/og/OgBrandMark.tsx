export function OgBrandMark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: "linear-gradient(135deg, #15339c 0%, #1d4ed8 55%, #2563eb 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="34" height="30" viewBox="0 0 88 76" fill="none">
          <polygon points="0,76 28,76 88,0 60,0" fill="#FFFFFF" />
          <polygon points="0,0 28,0 40.4,15.71 26.4,33.44" fill="#FFFFFF" />
          <polygon points="88,76 60,76 47.6,60.29 61.6,42.56" fill="#FFFFFF" />
        </svg>
      </div>
      <div style={{ display: "flex", fontSize: 36, fontWeight: 900, letterSpacing: "-1px" }}>
        <span>Job</span>
        <span style={{ color: "#60a5fa" }}>X</span>
        <span>pa</span>
      </div>
    </div>
  );
}
