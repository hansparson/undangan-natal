import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { EVENT_CONFIG } from "@/config/event";

export const alt = `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public/images/logo-gereja.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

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
          padding: "48px",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer gold ornamental frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "2px solid rgba(212, 175, 55, 0.55)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Church Logo in crisp ivory-gold circular medallion */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "144px",
            height: "144px",
            borderRadius: "9999px",
            background: "#FFF8F0",
            border: "4px solid #D4AF37",
            padding: "8px",
            boxShadow: "0 0 32px rgba(242, 202, 80, 0.5)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoDataUri}
            alt={EVENT_CONFIG.churchName}
            width={126}
            height={126}
            style={{ objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#F2CA50",
            fontFamily: "sans-serif",
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          {EVENT_CONFIG.churchName}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 58,
            fontWeight: 700,
            textAlign: "center",
            color: "#FFF8F0",
            lineHeight: 1.12,
          }}
        >
          {EVENT_CONFIG.eventTitle}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            padding: "14px 34px",
            borderRadius: "16px",
            border: "1.5px solid rgba(212, 175, 55, 0.55)",
            background: "rgba(74, 11, 22, 0.82)",
            fontSize: 26,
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
            marginTop: 24,
            fontSize: 22,
            fontFamily: "sans-serif",
            color: "#F3DFC1",
          }}
        >
          {`${EVENT_CONFIG.displayDate} • ${EVENT_CONFIG.displayTime}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
