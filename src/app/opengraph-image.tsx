import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.shortDescription}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded, light-keyed default OG image (wordmark + tagline). */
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
          backgroundColor: "#F7F6F3",
          backgroundImage:
            "linear-gradient(to right, #E5E3DD 1px, transparent 1px), linear-gradient(to bottom, #E5E3DD 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: "#3A2BE0",
              display: "flex",
            }}
          />
          <div style={{ fontSize: 34, fontWeight: 700, color: "#15171A" }}>
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#15171A",
              maxWidth: 920,
            }}
          >
            We design and build software that ships.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#5B6168" }}>
            Software design &amp; engineering · Dubai
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 20,
            color: "#5B6168",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 12, backgroundColor: "#FF6B4A" }} />
          Dubai · Systems: Operational · Shipping since {siteConfig.foundedYear}
        </div>
      </div>
    ),
    { ...size },
  );
}
