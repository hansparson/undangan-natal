"use client";

import { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function buildGoogleCalendarUrl(): string {
  const toUtcCompact = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_CONFIG.eventTitle} — ${EVENT_CONFIG.churchName}`,
    dates: `${toUtcCompact(EVENT_CONFIG.startDateIso)}/${toUtcCompact(
      EVENT_CONFIG.endDateIso
    )}`,
    details: `Tema: "${EVENT_CONFIG.themeTitle}" (${EVENT_CONFIG.bibleVerse})\n\n${EVENT_CONFIG.pastor.greeting}`,
    location: `${EVENT_CONFIG.location.venueName}, ${EVENT_CONFIG.location.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(EVENT_CONFIG.startDateIso));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  const units = [
    { label: "Hari", value: timeLeft ? pad(timeLeft.days) : "--" },
    { label: "Jam", value: timeLeft ? pad(timeLeft.hours) : "--" },
    { label: "Menit", value: timeLeft ? pad(timeLeft.minutes) : "--" },
    { label: "Detik", value: timeLeft ? pad(timeLeft.seconds) : "--" },
  ];

  return (
    <div className="space-y-5">
      {timeLeft?.isPast ? (
        <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#4A0B16]/65 backdrop-blur-md px-5 py-4 text-center">
          <p className="font-serif text-lg text-[#F2CA50]">
            Ibadah Perayaan Natal Sedang Berlangsung / Telah Dimulai
          </p>
          <p className="text-xs text-[#F8F4EC]/75 mt-1">
            Selamat merayakan Natal bersama keluarga tercinta.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2.5">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#4A0B16]/60 backdrop-blur-md py-4 px-2 shadow-[0_10px_28px_rgba(24,3,7,0.5)]"
            >
              <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2CA50] tabular-nums leading-none">
                {unit.value}
              </span>
              <span className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[#F8F4EC]/75 font-medium">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center">
        <a
          href={buildGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#4A0B16]/65 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-[#FFF8F0] transition hover:border-[#F2CA50] hover:bg-[#D4AF37]/20 active:scale-[0.98]"
        >
          <CalendarPlus className="w-4 h-4 text-[#F2CA50]" />
          <span>Simpan ke Kalender</span>
        </a>
      </div>
    </div>
  );
}
