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
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#6d63ee,#3e329e)", display: "flex" }} />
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
