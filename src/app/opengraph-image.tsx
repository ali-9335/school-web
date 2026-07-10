import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Dynamically generated Open Graph / Twitter share image.
 * Uses only standard latin characters so no external font download
 * is required at build time. Edit the markup to customise the card.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #16294f 0%, #1b2f57 55%, #0c1838 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#f6b73c",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#f6b73c",
            }}
          >
            {siteConfig.meta.board} · {siteConfig.address.city}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 32,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            {siteConfig.tagline} · {siteConfig.meta.grades}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "rgba(255,255,255,0.9)",
          }}
        >
          Rated {siteConfig.meta.rating} / 5 by {siteConfig.meta.reviewCount}+ parents
          {"   |   "}
          {siteConfig.contact.phoneDisplay}
        </div>
      </div>
    ),
    { ...size },
  );
}
