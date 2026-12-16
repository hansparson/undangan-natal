import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { EVENT_CONFIG } from "@/config/event";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#24050A",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`,
  description: `Tema: "${EVENT_CONFIG.themeTitle}" (${EVENT_CONFIG.bibleVerse}). ${EVENT_CONFIG.displayDate} pukul ${EVENT_CONFIG.displayTime}.`,
  openGraph: {
    title: `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`,
    description: `Mengundang Bapak/Ibu & keluarga hadir pada ${EVENT_CONFIG.displayDate} (${EVENT_CONFIG.displayTime}). Tema: "${EVENT_CONFIG.themeTitle}".`,
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`,
    description: `${EVENT_CONFIG.displayDate} • Tema: "${EVENT_CONFIG.themeTitle}"`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#24050A] font-sans text-[#FFF8F0] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
