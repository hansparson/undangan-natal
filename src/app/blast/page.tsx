"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Link2, Send } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { VIP_GUESTS } from "@/config/guests";

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function BlastHelperPage() {
  const [baseUrl, setBaseUrl] = useState("https://gmpuagapemamasa.site");
  const [namesInput, setNamesInput] = useState(
    VIP_GUESTS.map((g) => g.name).join("\n")
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const guestList = namesInput
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const buildInviteLink = (name: string) => {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    const matchedVip = VIP_GUESTS.find(
      (g) => g.name.toLowerCase() === name.toLowerCase()
    );
    if (matchedVip) {
      return `${cleanBase}/u/${matchedVip.slug}`;
    }
    return `${cleanBase}/?to=${encodeURIComponent(name)}`;
  };

  const buildWaMessage = (name: string) => {
    const link = buildInviteLink(name);
    return `Shalom Yth. ${name} ✨

Dalam rangka menyambut Kelahiran Sang Juruselamat Tuhan Yesus Kristus, dengan penuh sukacita kami mengundang Bapak/Ibu/Saudara(i) untuk hadir dalam *${EVENT_CONFIG.eventTitle}* ${EVENT_CONFIG.churchName}.

📅 ${EVENT_CONFIG.displayDate}
⏰ ${EVENT_CONFIG.displayTime}
📍 ${EVENT_CONFIG.location.venueName}
✨ Tema: _"${EVENT_CONFIG.themeTitle}"_ (${EVENT_CONFIG.bibleVerse})

Buka undangan digital di sini:
${link}

Merupakan sukacita bagi kami apabila Bapak/Ibu/Saudara(i) dapat hadir. Tuhan Yesus memberkati! 🙏`;
  };

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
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
            Daftar Undangan Khusus &amp; WA Blast
          </h1>
          <p className="mt-1.5 text-sm text-[#D0C5AF]">
            Salin tautan khusus atau langsung kirim pesan WhatsApp untuk tiap
            tamu. Anda juga bisa menambah nama baru di baris bawah.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#D4AF37]/35 bg-[#4A0B16]/65 p-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#F2CA50]">
              URL Website Undangan
            </label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://gmpuagapemamasa.site"
              className="mt-2 w-full rounded-xl border border-[#D4AF37]/35 bg-[#24050A]/80 px-4 py-2.5 text-sm text-[#FFF8F0] focus:border-[#F2CA50] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#F2CA50]">
              Daftar Nama Tamu (1 nama per baris)
            </label>
            <textarea
              rows={10}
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
            const link = buildInviteLink(name);
            const msg = buildWaMessage(name);
            const waShareUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            const linkKey = `link-${idx}-${toSlug(name)}`;
            const msgKey = `msg-${idx}-${toSlug(name)}`;
            return (
              <div
                key={`${name}-${idx}`}
                className="flex flex-col gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#4A0B16]/50 p-4"
              >
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[#FFF8F0]">
                    {idx + 1}. {name}
                  </p>
                  <p className="truncate text-xs text-[#F2CA50]/85 mt-0.5">
                    {link}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(link, linkKey)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 px-3 py-2 text-xs font-medium text-[#FFF8F0] hover:bg-[#D4AF37]/15"
                  >
                    {copiedKey === linkKey ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Link Tersalin
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5 text-[#F2CA50]" />
                        Salin Link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopy(msg, msgKey)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 px-3 py-2 text-xs font-medium text-[#FFF8F0] hover:bg-[#D4AF37]/15"
                  >
                    {copiedKey === msgKey ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Pesan Tersalin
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
