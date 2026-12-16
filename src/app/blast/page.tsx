"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Send } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

export default function BlastHelperPage() {
  const [baseUrl, setBaseUrl] = useState("https://undangan-natal.vercel.app");
  const [namesInput, setNamesInput] = useState(
    "Keluarga Bpk. Andi\nKeluarga Ibu Maria\nBpk. Hendra & Keluarga"
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const guestList = namesInput
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const buildInviteLink = (name: string) => {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    return `${cleanBase}/?to=${encodeURIComponent(name)}`;
  };

  const buildWaMessage = (name: string) => {
    const link = buildInviteLink(name);
    return `Shalom ${name} ✨

Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i beserta keluarga untuk hadir dalam *${EVENT_CONFIG.eventTitle}* ${EVENT_CONFIG.churchName}.

📅 ${EVENT_CONFIG.displayDate}
⏰ ${EVENT_CONFIG.displayTime}
📍 ${EVENT_CONFIG.location.venueName}
✨ Tema: _"${EVENT_CONFIG.themeTitle}"_ (${EVENT_CONFIG.bibleVerse})

Buka undangan digital di sini:
${link}

Tuhan Yesus memberkati! 🙏`;
  };

  const handleCopy = async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#24050A] px-5 py-10 text-[#FFF8F0]">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#F2CA50] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Undangan
        </Link>

        <div>
          <h1 className="font-serif text-3xl font-semibold text-[#F2CA50]">
            Generator Link WA Blast
          </h1>
          <p className="mt-1.5 text-sm text-[#D0C5AF]">
            Tempel daftar nama jemaat (satu nama per baris) untuk menghasilkan
            tautan personal &amp; pesan WhatsApp siap kirim.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#D4AF37]/35 bg-[#4A0B16]/65 p-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#F2CA50]">
              URL Website Undangan (setelah deploy Vercel)
            </label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://natal.gerejaanda.org"
              className="mt-2 w-full rounded-xl border border-[#D4AF37]/35 bg-[#24050A]/80 px-4 py-2.5 text-sm text-[#FFF8F0] focus:border-[#F2CA50] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#F2CA50]">
              Daftar Nama Jemaat (1 nama per baris)
            </label>
            <textarea
              rows={5}
              value={namesInput}
              onChange={(e) => setNamesInput(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#D4AF37]/35 bg-[#24050A]/80 px-4 py-2.5 text-sm text-[#FFF8F0] focus:border-[#F2CA50] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D0C5AF]">
            Hasil ({guestList.length} tamu)
          </p>
          {guestList.map((name, idx) => {
            const msg = buildWaMessage(name);
            const waShareUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            return (
              <div
                key={`${name}-${idx}`}
                className="flex flex-col gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#4A0B16]/50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[#F8F4EC]">
                    {name}
                  </p>
                  <p className="truncate text-xs text-[#D0C5AF]">
                    {buildInviteLink(name)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(msg, idx)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 px-3 py-2 text-xs font-medium text-[#F8F4EC] hover:bg-[#D4AF37]/15"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#F2CA50]" />
                        Salin Pesan
                      </>
                    )}
                  </button>

                  <a
                    href={waShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#24050A] hover:brightness-110"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Kirim WA
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
