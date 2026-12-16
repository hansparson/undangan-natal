"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface StoryChapter {
  id: string;
  chapterLabel: string;
  title: string;
  verseRef: string;
  quote: string;
  narrative: string;
  imageUrl: string;
  imageAlt: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "kabar-sukacita",
    chapterLabel: "Bab I",
    title: "Kabar Sukacita bagi Maria",
    verseRef: "Lukas 1:30–31",
    quote:
      "“Jangan takut, hai Maria, sebab engkau beroleh kasih karunia di hadapan Allah. Sesungguhnya engkau akan mengandung dan akan melahirkan seorang anak laki-laki dan hendaklah engkau menamai Dia Yesus.”",
    narrative:
      "Di kota kecil Nazaret, malaikat Gabriel membawa janji keselamatan yang telah dinantikan berabad-abad.",
    imageUrl: "/images/kisah-malaikat.webp",
    imageAlt: "Malaikat Gabriel menyampaikan kabar sukacita kepada Maria",
  },
  {
    id: "menuju-betlehem",
    chapterLabel: "Bab II",
    title: "Perjalanan ke Betlehem",
    verseRef: "Lukas 2:4–5",
    quote:
      "“Demikian juga Yusuf pergi dari kota Nazaret di Galilea ke Yudea, ke kota Daud yang bernama Betlehem... bersama-sama dengan Maria, tunangannya, yang sedang mengandung.”",
    narrative:
      "Di bawah langit malam yang tenang, Yusuf dan Maria menempuh perjalanan jauh dalam ketaatan penuh iman.",
    imageUrl: "/images/kisah-betlehem.webp",
    imageAlt: "Yusuf dan Maria dalam perjalanan menuju kota Betlehem",
  },
  {
    id: "lahir-di-palungan",
    chapterLabel: "Bab III",
    title: "Lahir di Palungan",
    verseRef: "Lukas 2:6–7",
    quote:
      "“...ia melahirkan seorang anak laki-laki, anaknya yang sulung, lalu dibungkusnya dengan lampin dan dibaringkannya di dalam palungan, karena tidak ada tempat bagi mereka di rumah penginapan.”",
    narrative:
      "Sang Raja Damai hadir dengan kesederhanaan, membawa terang dan pengharapan yang menerangi seluruh dunia.",
    imageUrl: "/images/bayi-yesus.webp",
    imageAlt: "Bayi Yesus terbaring damai di dalam palungan",
  },
  {
    id: "pujian-malaikat",
    chapterLabel: "Bab IV",
    title: "Kemuliaan bagi Allah",
    verseRef: "Lukas 2:13–14",
    quote:
      "“Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi di antara manusia yang berkenan kepada-Nya.”",
    narrative:
      "Para gembala bersukacita mendengar pujian bala tentara sorga. Mari kita pun bersama-sama datang menyembah Dia di malam Natal ini.",
    imageUrl: "/images/kisah-gembala.webp",
    imageAlt: "Para gembala memandang cahaya malaikat di langit malam Betlehem",
  },
];

interface BibleStoryBookProps {
  onPageTurn?: () => void;
}

export default function BibleStoryBook({ onPageTurn }: BibleStoryBookProps) {
  // pageIndex: 0 = Cover, 1..4 = Story chapters
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(
    null
  );
  const touchStartX = useRef<number | null>(null);

  const totalPages = STORY_CHAPTERS.length + 1; // Cover + 4 chapters

  // Preload all lightweight WebP chapter illustrations on mount so page flips are instant
  useEffect(() => {
    STORY_CHAPTERS.forEach((chapter) => {
      const img = new window.Image();
      img.src = chapter.imageUrl;
    });
  }, []);

  const turnToPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIndex) return;
    const dir = nextIdx > pageIndex ? "next" : "prev";
    setFlipDirection(dir);
    onPageTurn?.();

    window.setTimeout(() => {
      setPageIndex(nextIdx);
    }, 180);

    window.setTimeout(() => {
      setFlipDirection(null);
    }, 520);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0 && pageIndex < totalPages - 1) {
      turnToPage(pageIndex + 1);
    } else if (delta > 0 && pageIndex > 0) {
      turnToPage(pageIndex - 1);
    }
  };

  const currentChapter =
    pageIndex > 0 ? STORY_CHAPTERS[pageIndex - 1] : null;

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="text-center space-y-1.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#4A0B16]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CA50]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Kisah Alkitab Interaktif</span>
        </div>
        <h2 className="font-serif text-2xl font-semibold text-[#FFF8F0]">
          Kisah Kelahiran Yesus
        </h2>
        <p className="text-xs text-[#F3DFC1]/80">
          Ketuk atau geser halaman untuk membaca kisah malam kudus
        </p>
      </div>

      {/* 3D Perspective Book Container */}
      <div
        className="relative mx-auto w-full max-w-[380px] select-none"
        style={{ perspective: "1400px" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Stacked book pages shadow layers (gives physical 3D book thickness) */}
        <div
          aria-hidden="true"
          className="absolute inset-y-2 -right-2 left-3 rounded-r-2xl rounded-l-md border border-[#D4AF37]/30 bg-[#E6D5B8]/90 shadow-lg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-1 -right-1 left-2 rounded-r-2xl rounded-l-md border border-[#D4AF37]/35 bg-[#F4E8D1]/95"
        />

        {/* Animated Active Book Page */}
        <div
          className={`relative overflow-hidden rounded-r-2xl rounded-l-md transition-all duration-500 ease-out will-change-transform ${
            flipDirection === "next"
              ? "animate-page-flip-next"
              : flipDirection === "prev"
                ? "animate-page-flip-prev"
                : ""
          }`}
          style={{
            transformStyle: "preserve-3d",
            boxShadow:
              "0 20px 44px rgba(18, 2, 5, 0.72), inset 10px 0 18px rgba(0,0,0,0.22)",
          }}
        >
          {pageIndex === 0 ? (
            /* =============================================================== */
            /* PAGE 0: VELVET CRIMSON EMBOSSED BOOK COVER                      */
            /* =============================================================== */
            <div
              onClick={() => turnToPage(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") turnToPage(1);
              }}
              className="relative flex min-h-[440px] cursor-pointer flex-col items-center justify-between border-2 border-[#D4AF37]/65 px-7 py-9 text-center"
              style={{
                background:
                  "radial-gradient(circle at 55% 32%, #7A1224 0%, #4C0815 58%, #2E040C 100%)",
              }}
            >
              {/* Leather Book Spine Accent on Left */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/45 via-[#D4AF37]/20 to-transparent border-r border-[#D4AF37]/35" />

              {/* Embossed Gold Inner Frame */}
              <div className="pointer-events-none absolute inset-3.5 rounded-xl border border-[#D4AF37]/45" />

              <div className="relative z-10 flex flex-col items-center pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FFE088]/85">
                  Injil Lukas 1 – 2
                </span>
                {/* Embossed Golden Cross & Star */}
                <div className="mt-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#F2CA50]/60 bg-[#3B0610]/70 shadow-[0_0_26px_rgba(242,202,80,0.35)]">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 4V32M10 14H26"
                      stroke="#F2CA50"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18 8L19.5 12.5L24 14L19.5 15.5L18 20L16.5 15.5L12 14L16.5 12.5L18 8Z"
                      fill="#FFE088"
                    />
                  </svg>
                </div>
              </div>

              <div className="relative z-10 my-auto space-y-3 px-2">
                <h3 className="font-serif text-3xl font-semibold leading-tight text-[#FFE088] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                  Kisah Malam Kudus
                </h3>
                <div className="mx-auto h-[1px] w-16 bg-gradient-to-r from-transparent via-[#F2CA50] to-transparent" />
                <p className="font-serif text-sm italic text-[#FFF8F0]/85">
                  Kelahiran Sang Terang Dunia
                </p>
              </div>

              <div className="relative z-10 pb-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2CA50] to-[#D4AF37] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#24050A] shadow-[0_6px_22px_rgba(212,175,55,0.45)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Buka Buku Kisah
                </span>
              </div>
            </div>
          ) : (
            /* =============================================================== */
            /* PAGES 1–4: WARM ILLUSTRATED PARCHMENT BIBLE PAGES               */
            /* =============================================================== */
            currentChapter && (
              <div
                className="relative flex min-h-[440px] flex-col justify-between border border-[#D4AF37]/70 px-5 py-5 text-[#381016]"
                style={{
                  background:
                    "linear-gradient(135deg, #FDF8EC 0%, #F7EBCE 55%, #EFE0BC 100%)",
                }}
              >
                {/* Book Spine Crease Shadow on Left */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#5A2D18]/25 via-[#5A2D18]/5 to-transparent" />

                {/* Top Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-[#B8923A]/35 pb-2 pl-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C1D2C]">
                    {currentChapter.chapterLabel}
                  </span>
                  <span className="font-serif text-xs font-semibold italic text-[#7A5616]">
                    {currentChapter.verseRef}
                  </span>
                </div>

                {/* Chapter Illustration */}
                <div className="relative z-10 my-3 ml-2 overflow-hidden rounded-xl border-2 border-[#C9A243]/65 shadow-md">
                  <div className="relative h-40 w-full bg-[#3A0710]">
                    <Image
                      src={currentChapter.imageUrl}
                      alt={currentChapter.imageAlt}
                      fill
                      unoptimized
                      priority
                      sizes="(max-width: 420px) 90vw, 340px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Title, Scripture Quote & Narrative */}
                <div className="relative z-10 space-y-2 pl-2 text-left">
                  <h3 className="font-serif text-xl font-bold leading-snug text-[#5A0B18]">
                    {currentChapter.title}
                  </h3>
                  <p className="font-serif text-[13px] italic leading-relaxed text-[#4A1C22]">
                    {currentChapter.quote}
                  </p>
                  <p className="text-xs leading-relaxed text-[#5C3A2E]">
                    {currentChapter.narrative}
                  </p>
                </div>

                {/* Page Footer Number */}
                <div className="relative z-10 mt-3 flex items-center justify-between border-t border-[#B8923A]/30 pt-2 pl-2 text-[11px] text-[#7A5616]">
                  <span>Kisah Natal</span>
                  <span className="font-serif font-semibold">
                    Halaman {pageIndex} / {STORY_CHAPTERS.length}
                  </span>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Book Navigation Controls + Progress Dots */}
      <div className="mx-auto flex max-w-[380px] items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => turnToPage(pageIndex - 1)}
          disabled={pageIndex === 0}
          className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-[#4A0B16]/70 px-3.5 py-2 text-xs font-medium text-[#FFF8F0] transition hover:border-[#F2CA50] disabled:opacity-35 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-3.5 w-3.5 text-[#F2CA50]" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={idx === 0 ? "Sampul Buku" : `Halaman ${idx}`}
              onClick={() => turnToPage(idx)}
              className={`h-2 rounded-full transition-all ${
                pageIndex === idx
                  ? "w-5 bg-[#F2CA50]"
                  : "w-2 bg-[#D4AF37]/35 hover:bg-[#D4AF37]/65"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            turnToPage(pageIndex < totalPages - 1 ? pageIndex + 1 : 0)
          }
          className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2CA50] px-3.5 py-2 text-xs font-semibold text-[#24050A] shadow-[0_4px_14px_rgba(212,175,55,0.35)] transition hover:brightness-110 active:scale-95"
        >
          <span>
            {pageIndex === 0
              ? "Mulai Baca"
              : pageIndex === totalPages - 1
                ? "Tutup Buku"
                : "Berikutnya"}
          </span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
