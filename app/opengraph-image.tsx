import { ImageResponse } from "next/og";
import { SITE } from "@/lib/config";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name} — ${SITE.tagline}`;

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(60% 50% at 30% 20%, #ffffff, transparent 60%), radial-gradient(60% 50% at 80% 80%, #e8b4b8, transparent 60%), linear-gradient(160deg, #faf7f2 0%, #f3e7dc 100%)",
          color: "#2A2024",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#C98A8E",
          }}
        >
          <div style={{ display: "flex", width: 50, height: 1, background: "#C98A8E" }} />
          <div style={{ display: "flex" }}>
            {SITE.ownerTitle} · {SITE.city}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 110,
              lineHeight: 1.02,
              fontWeight: 500,
              letterSpacing: -1,
            }}
          >
            <div style={{ display: "flex" }}>Unika naglar</div>
            <div style={{ display: "flex", fontStyle: "italic" }}>med perfektion</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#5B4C52",
              maxWidth: 760,
              lineHeight: 1.3,
            }}
          >
            {SITE.name} · {SITE.city}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#2A2024",
          }}
        >
          <div style={{ display: "flex" }}>{SITE.name}</div>
          <div style={{ display: "flex", color: "#5B4C52" }}>
            Boka via DM eller SMS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
