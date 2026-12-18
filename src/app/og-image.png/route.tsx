export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";



const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "linear-gradient(135deg, #ffffff 0%, #f2f3ff 55%, #e5e7ff 100%)", color: "#0b1220",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill="#151a36" />
            <rect x="15" y="18" width="8" height="32" rx="3" fill="#fff" />
            <rect x="20" y="31" width="20" height="7" rx="2.5" fill="#fff" />
            <path d="M37 50V24h-5l9-12 9 12h-5v26z" fill="#8b7ff5" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 32, fontWeight: 800 }}>{siteConfig.brandName}</span>
            <span style={{ fontSize: 22, color: "#64748b" }}>{siteConfig.tagline} · {siteConfig.location}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>Smarter SEO &amp; AI Search Visibility</span>
          <span style={{ fontSize: 30, color: "#475569", marginTop: 22 }}>Monthly SEO + GEO packages from ₹4,999 for businesses across India</span>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["On-Page SEO", "Technical SEO", "Off-Page SEO", "GEO / AEO"].map((t) => (
            <span key={t} style={{ fontSize: 22, padding: "10px 20px", borderRadius: 999, background: "#ffffff", border: "1px solid #cdd0fe", color: "#4b3ac4" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
