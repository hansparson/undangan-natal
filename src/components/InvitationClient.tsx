"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  MailOpen,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import {
  ChristmasBells,
  ChristmasStringLights,
  FestiveFooterScene,
  FloatingSnowflakes,
  FlyingReindeer,
  HangingOrnaments,
  HollyDivider,
} from "./ChristmasDecorations";
import BibleStoryBook from "./BibleStoryBook";
import ChristmasScene from "./ChristmasScene";
import ChurchLogo from "./ChurchLogo";
import CountdownTimer from "./CountdownTimer";
import MusicToggle from "./MusicToggle";
import RevealOnScroll from "./RevealOnScroll";

interface InvitationClientProps {
  initialGuestName?: string;
  initialGuestPlace?: string;
}

export default function InvitationClient({
  initialGuestName,
  initialGuestPlace,
}: InvitationClientProps = {}) {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to")?.trim();
  const rawPlace = searchParams.get("di")?.trim();
  const guestName =
    rawGuest && rawGuest.length > 0
      ? rawGuest
      : initialGuestName && initialGuestName.length > 0
        ? initialGuestName
        : "Keluarga & Sahabat Terkasih";
  const guestPlace =
    rawPlace && rawPlace.length > 0
      ? rawPlace
      : initialGuestPlace && initialGuestPlace.length > 0
        ? initialGuestPlace
        : "Di Tempat";

  const [isOpened, setIsOpened] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [storyPulse, setStoryPulse] = useState(0);

  // Lock body scroll while Cover is active so the opening transition feels like an envelope
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(Math.max(window.scrollY / docHeight, 0), 1)
          : 0;
      setScrollProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappContactUrl = `https://wa.me/${EVENT_CONFIG.contactPerson.whatsappNumber}?text=${encodeURIComponent(
    `Shalom panitia ${EVENT_CONFIG.churchName}, saya ${guestName} ingin menanyakan informasi terkait ${EVENT_CONFIG.eventTitle}. Terima kasih, Tuhan Yesus memberkati!`
  )}`;

  return (
    <div className="relative min-h-screen w-full text-[#FFF8F0] selection:bg-[#D4AF37]/35">
      {/* Interactive Scroll-Driven 3D Three.js Background */}
      <ChristmasScene isOpened={isOpened} storyPulse={storyPulse} />

      {/* Festive Christmas Lights, Swaying Hanging Ornaments, Snowflakes & Flying Reindeer */}
      <ChristmasStringLights belowHeader={isOpened} />
      <HangingOrnaments belowHeader={isOpened} />
      <FloatingSnowflakes />
      <FlyingReindeer />

      {/* ===================================================================== */}
      {/* FULLSCREEN COVER OVERLAY (Sampul Pembuka sebelum tombol diklik)       */}
      {/* ===================================================================== */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-10 text-center transition-all duration-700 ease-out ${
          isOpened
            ? "pointer-events-none opacity-0 scale-105"
            : "opacity-100 scale-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(74,11,22,0.22) 0%, rgba(28,3,7,0.78) 100%)",
        }}
      >
        <div className="flex flex-col items-center gap-3 pt-12">
          <ChurchLogo size={88} />
          <p className="max-w-xs text-[11px] font-semibold uppercase tracking-[0.18em] leading-relaxed text-[#F2CA50]">
            {EVENT_CONFIG.churchName}
          </p>
        </div>

        <div className="my-auto flex max-w-sm flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#4A0B16]/75 px-4 py-1.5 text-xs font-medium text-[#FFE088] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#F2CA50]" />
            Undangan Natal Digital
          </span>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#FFF8F0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            {EVENT_CONFIG.eventTitle}
          </h1>

          <p className="mt-3 text-sm text-[#FFF8F0]/85">
            {EVENT_CONFIG.displayDate} • {EVENT_CONFIG.displayTime}
          </p>
        </div>

        <div className="w-full max-w-xs space-y-4 pb-4">
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#4A0B16]/70 px-5 py-3.5 backdrop-blur-md shadow-[0_10px_28px_rgba(20,2,5,0.5)]">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#F3DFC1]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="mt-1 font-serif text-lg font-medium text-[#F2CA50]">
              {guestName}
            </p>
            <p className="mt-0.5 text-xs text-[#FFF8F0]/75">
              {guestPlace === "Di Tempat" ? "Di Tempat" : `Di ${guestPlace}`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenInvitation}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2CA50] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#24050A] shadow-[0_10px_32px_rgba(212,175,55,0.45)] transition hover:brightness-110 active:scale-[0.98]"
          >
            <MailOpen className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* STICKY MINIMAL TOP HEADER + SCROLL PROGRESS BAR                       */}
      {/* ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isOpened ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[460px] items-center justify-between border-b border-[#D4AF37]/30 bg-[#2B060C]/90 px-4 py-3 backdrop-blur-lg shadow-[0_6px_24px_rgba(18,2,5,0.55)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <ChurchLogo size={40} />
            <span className="truncate font-serif text-sm font-semibold tracking-wide text-[#FFE088]">
              {EVENT_CONFIG.churchShortName}
            </span>
          </div>
          <nav className="flex items-center gap-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#FFF8F0]/85">
            <a href="#kisah" className="hover:text-[#F2CA50] transition">
              Kisah
            </a>
            <a href="#jadwal" className="hover:text-[#F2CA50] transition">
              Jadwal
            </a>
            <a href="#lokasi" className="hover:text-[#F2CA50] transition">
              Lokasi
            </a>
          </nav>
        </div>
        {/* Thin golden scroll progress bar */}
        <div className="mx-auto max-w-[460px] h-[2px] bg-[#D4AF37]/15">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFE088] transition-[width] duration-150"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </header>

      {/* ===================================================================== */}
      {/* MAIN MOBILE-FIRST INVITATION CONTENT (Max 460px centered)             */}
      {/* Hidden completely until "Buka Undangan" is clicked so cover is clean  */}
      {/* ===================================================================== */}
      <main
        aria-hidden={!isOpened}
        className={`relative z-10 mx-auto w-full max-w-[460px] px-5 pt-28 pb-28 space-y-11 transition-all duration-700 ease-out ${
          isOpened
            ? "opacity-100 translate-y-0 delay-200"
            : "pointer-events-none opacity-0 translate-y-6"
        }`}
      >
        {/* 1. HERO: LOGO GEREJA, SAPAAN TAMU, GAMBAR BAYI YESUS & TEMA NATAL */}
        <section className="flex flex-col items-center text-center pt-4 space-y-6">
          <RevealOnScroll className="flex flex-col items-center space-y-3">
            <ChurchLogo size={92} />
            <p className="max-w-xs text-xs font-semibold uppercase tracking-[0.18em] leading-relaxed text-[#F2CA50]">
              {EVENT_CONFIG.churchName}
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#4A0B16]/70 px-4 py-1.5 text-xs font-medium text-[#FFE088] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#F2CA50]" />
              <span>Kepada Yth. {guestName}</span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180} className="space-y-2">
            <h1 className="font-serif text-4xl font-semibold leading-[1.15] text-[#FFF8F0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {EVENT_CONFIG.eventTitle}
            </h1>
            <p className="text-xs uppercase tracking-[0.18em] text-[#F3DFC1]/85">
              Scroll ke bawah untuk melihat detail acara
            </p>
          </RevealOnScroll>

          {/* TEMA NATAL + GAMBAR BAYI YESUS DI PALUNGAN */}
          <RevealOnScroll delayMs={250} className="w-full">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#4A0B16]/65 backdrop-blur-md shadow-[0_14px_40px_rgba(20,2,5,0.6)]">
              {/* Gambar Bayi Yesus di Palungan */}
              <div className="relative h-52 w-full overflow-hidden border-b border-[#D4AF37]/30">
                <Image
                  src={EVENT_CONFIG.nativityImageUrl}
                  alt="Ilustrasi Bayi Yesus di Palungan"
                  fill
                  unoptimized
                  sizes="(max-width: 460px) 100vw, 420px"
                  className="object-cover object-center"
                  priority
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(36,5,10,0.12) 0%, rgba(36,5,10,0.05) 55%, rgba(74,11,22,0.92) 100%)",
                  }}
                />
              </div>

              <div className="p-6 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2CA50]">
                  {EVENT_CONFIG.themeLabel}
                </p>
                <h2 className="mt-2.5 font-serif text-2xl italic font-medium leading-snug text-[#FFF8F0]">
                  &ldquo;{EVENT_CONFIG.themeTitle}&rdquo;
                </h2>
                <div className="mt-3 flex items-center justify-center gap-3 text-xs font-medium text-[#F3DFC1]">
                  <span className="h-[1px] w-6 bg-[#D4AF37]/55" />
                  <span>{EVENT_CONFIG.bibleVerse}</span>
                  <span className="h-[1px] w-6 bg-[#D4AF37]/55" />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#FFF8F0]/80">
                  {EVENT_CONFIG.bibleQuote}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <div className="pt-1 text-[#F2CA50]/80 animate-bounce">
            <ChevronDown className="h-5 w-5" />
          </div>
        </section>

        <HollyDivider />

        {/* 1B. BUKU KISAH NATAL INTERAKTIF 3D */}
        <section id="kisah" className="scroll-mt-20">
          <RevealOnScroll>
            <BibleStoryBook onPageTurn={() => setStoryPulse((p) => p + 1)} />
          </RevealOnScroll>
        </section>

        <HollyDivider />

        {/* 2. TANGGAL MULAI & TIMER MUNDUR */}
        <section id="jadwal" className="scroll-mt-20 space-y-5">
          <RevealOnScroll className="space-y-3">
            <ChristmasBells />
            <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#4A0B16]/65 p-5 backdrop-blur-md shadow-[0_12px_32px_rgba(20,2,5,0.52)] space-y-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CA50]">
                Waktu Pelaksanaan
              </p>
              <p className="text-xs leading-relaxed text-[#FFF8F0]/85 px-1">
                {EVENT_CONFIG.invitationIntro}
              </p>
              <div className="flex flex-col items-center gap-1.5 pt-1">
                <div className="inline-flex items-center gap-2 text-base font-semibold text-[#FFF8F0]">
                  <Calendar className="h-4 w-4 text-[#F2CA50]" />
                  <span>{EVENT_CONFIG.displayDate}</span>
                </div>
                <div className="inline-flex items-center gap-2 text-sm text-[#F3DFC1]">
                  <Clock className="h-4 w-4 text-[#D4AF37]" />
                  <span>{EVENT_CONFIG.displayTime}</span>
                </div>
              </div>
              <p className="pt-1 text-xs font-medium text-[#FFE088]/90">
                Tempat: {EVENT_CONFIG.location.venueName}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120}>
            <CountdownTimer />
          </RevealOnScroll>
        </section>

        <HollyDivider />

        {/* 3. FOTO & SAPAAN PENDETA */}
        <section id="gembala" className="scroll-mt-20">
          <RevealOnScroll>
            <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#4A0B16]/65 p-6 sm:p-7 text-center backdrop-blur-md shadow-[0_16px_40px_rgba(20,2,5,0.58)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2CA50]">
                Mengetahui Ketua Jemaat
              </p>

              {/* Arched Gold-Framed Pastor Portrait */}
              <div className="relative mx-auto mt-5 h-64 w-52 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#D4AF37]/75 bg-[#24050A] shadow-[0_0_32px_rgba(242,202,80,0.25)]">
                <Image
                  src={EVENT_CONFIG.pastor.photoUrl}
                  alt={EVENT_CONFIG.pastor.name}
                  fill
                  unoptimized
                  sizes="208px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <h3 className="mt-5 font-serif text-xl font-semibold text-[#F2CA50]">
                {EVENT_CONFIG.pastor.name}
              </h3>
              <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-[#F3DFC1]">
                {EVENT_CONFIG.pastor.role}
              </p>

              <div className="mx-auto my-4 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent" />

              <p className="font-serif text-[15px] italic leading-relaxed text-[#FFF8F0]/90">
                &ldquo;{EVENT_CONFIG.pastor.greeting}&rdquo;
              </p>
            </div>
          </RevealOnScroll>
        </section>

        <HollyDivider />

        {/* 4. TAMPILAN GMAP LOKASI IBADAH */}
        <section id="lokasi" className="scroll-mt-20 space-y-5">
          <RevealOnScroll className="text-center space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#4A0B16]/70 text-[#F2CA50]">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#FFF8F0]">
              Lokasi Ibadah
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#4A0B16]/65 backdrop-blur-md shadow-[0_16px_40px_rgba(20,2,5,0.58)]">
              {/* Interactive Embedded Google Maps */}
              <div className="relative h-56 w-full bg-[#24050A]">
                <iframe
                  title={`Peta ${EVENT_CONFIG.location.venueName}`}
                  src={EVENT_CONFIG.location.googleMapsEmbedUrl}
                  className="h-full w-full border-0 brightness-95 contrast-105"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="p-6 text-center space-y-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#F2CA50]">
                    {EVENT_CONFIG.location.venueName}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FFF8F0]/85">
                    {EVENT_CONFIG.location.address}
                  </p>
                  <p className="mt-2 text-xs text-[#F3DFC1]/85">
                    {EVENT_CONFIG.location.parkingNote}
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={EVENT_CONFIG.location.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F2CA50] to-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#24050A] shadow-[0_8px_24px_rgba(212,175,55,0.35)] transition hover:brightness-110 active:scale-[0.98]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>

                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/55 bg-[#24050A]/60 px-5 py-3.5 text-sm font-medium text-[#FFF8F0] transition hover:border-[#F2CA50] hover:bg-[#D4AF37]/15 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F2CA50]" />
                    <span>{EVENT_CONFIG.contactPerson.title} (WhatsApp)</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* 5. MEDIA SOSIAL & FOOTER PENUTUP */}
        <footer className="pt-2 pb-4 text-center space-y-5">
          <RevealOnScroll>
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#4A0B16]/55 p-5 backdrop-blur-md shadow-[0_12px_32px_rgba(20,2,5,0.45)] space-y-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CA50]">
                Ikuti Media Sosial Gereja
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {/* Instagram Button */}
                <a
                  href={EVENT_CONFIG.socialMedia.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-[#24050A]/65 px-4 py-3 text-xs font-medium text-[#FFF8F0] transition hover:border-[#F2CA50] hover:bg-[#D4AF37]/15 active:scale-[0.98]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <defs>
                      <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F58529" />
                        <stop offset="45%" stopColor="#DD2A7B" />
                        <stop offset="100%" stopColor="#8134AF" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="6"
                      stroke="url(#igGrad)"
                      strokeWidth="2.1"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4.2"
                      stroke="url(#igGrad)"
                      strokeWidth="2.1"
                    />
                    <circle cx="17.4" cy="6.6" r="1.25" fill="#F2CA50" />
                  </svg>
                  <span className="truncate">
                    {EVENT_CONFIG.socialMedia.instagram.handle}
                  </span>
                </a>

                {/* TikTok Button */}
                <a
                  href={EVENT_CONFIG.socialMedia.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-[#24050A]/65 px-4 py-3 text-xs font-medium text-[#FFF8F0] transition hover:border-[#F2CA50] hover:bg-[#D4AF37]/15 active:scale-[0.98]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    {/* Subtle cyan & pink TikTok offset shadow */}
                    <path
                      d="M16.5 3.5c.4 2.1 1.9 3.6 4 3.9v2.9c-1.5 0-2.9-.5-4-1.3v5.7a5.4 5.4 0 1 1-4.7-5.3v3a2.5 2.5 0 1 0 1.8 2.4V3.5h2.9Z"
                      fill="#25F4EE"
                      transform="translate(-0.7, -0.5)"
                      opacity="0.85"
                    />
                    <path
                      d="M16.5 3.5c.4 2.1 1.9 3.6 4 3.9v2.9c-1.5 0-2.9-.5-4-1.3v5.7a5.4 5.4 0 1 1-4.7-5.3v3a2.5 2.5 0 1 0 1.8 2.4V3.5h2.9Z"
                      fill="#FE2C55"
                      transform="translate(0.7, 0.5)"
                      opacity="0.85"
                    />
                    <path
                      d="M16.5 3.5c.4 2.1 1.9 3.6 4 3.9v2.9c-1.5 0-2.9-.5-4-1.3v5.7a5.4 5.4 0 1 1-4.7-5.3v3a2.5 2.5 0 1 0 1.8 2.4V3.5h2.9Z"
                      fill="#FFF8F0"
                    />
                  </svg>
                  <span className="truncate">
                    {EVENT_CONFIG.socialMedia.tiktok.handle}
                  </span>
                </a>
              </div>
            </div>

            <div className="pt-4">
              <FestiveFooterScene />
            </div>
            <p className="mt-3 font-serif text-xl sm:text-2xl italic text-[#F2CA50]">
              {EVENT_CONFIG.footerHeadline}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#FFF8F0]/90">
              {EVENT_CONFIG.footerNote}
            </p>
            <p className="mt-4 text-[11px] text-[#F3DFC1]/70">
              {EVENT_CONFIG.committeeName}
            </p>
          </RevealOnScroll>
        </footer>
      </main>

      {/* Floating Christmas Music Toggle */}
      <MusicToggle autoStartSignal={isOpened} />
    </div>
  );
}
