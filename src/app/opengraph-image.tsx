import { ImageResponse } from "next/og";
import { EVENT_CONFIG } from "@/config/event";

export const alt = `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`;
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 25%, #6E1120 0%, #3A0710 58%, #1C0307 100%)",
          color: "#FFF8F0",
          padding: "56px",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer gold frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(212, 175, 55, 0.45)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#F2CA50",
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          {EVENT_CONFIG.churchName}
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 64,
            fontWeight: 700,
            textAlign: "center",
            color: "#F8F4EC",
            lineHeight: 1.15,
          }}
        >
          {EVENT_CONFIG.eventTitle}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            padding: "16px 36px",
            borderRadius: "16px",
            border: "1px solid rgba(212, 175, 55, 0.5)",
            background: "rgba(28, 37, 65, 0.7)",
            fontSize: 28,
            fontStyle: "italic",
            color: "#FFE088",
            textAlign: "center",
          }}
        >
          {`"${EVENT_CONFIG.themeTitle}" — ${EVENT_CONFIG.bibleVerse}`}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 24,
            fontFamily: "sans-serif",
            color: "#D0C5AF",
          }}
        >
          {`${EVENT_CONFIG.displayDate} • ${EVENT_CONFIG.displayTime}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
