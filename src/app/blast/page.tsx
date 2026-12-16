"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Link2,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { VIP_GUESTS } from "@/config/guests";

interface SavedGuest {
  id: string;
  name: string;
  place: string;
  slug: string;
  sent?: boolean;
}

const STORAGE_KEY = "gmpu_natal_2026_guests_v1";
const URL_STORAGE_KEY = "gmpu_natal_2026_base_url_v1";

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getDefaultGuests(): SavedGuest[] {
  return VIP_GUESTS.map((g, i) => ({
    id: `vip-${i}-${g.slug}`,
    name: g.name,
    place: g.place,
    slug: g.slug,
    sent: false,
  }));
}

export default function BlastHelperPage() {
  const [baseUrl, setBaseUrl] = useState("https://gmpuagapemamasa.site");
  const [guests, setGuests] = useState<SavedGuest[]>(getDefaultGuests);
  const [hydrated, setHydrated] = useState(false);

  // Add-guest form state
  const [newName, setNewName] = useState("");
  const [newPlace, setNewPlace] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [justAddedName, setJustAddedName] = useState<string | null>(null);

  // Load saved guests & baseUrl from localStorage on mount
  useEffect(() => {
    try {
      const savedGuestsRaw = window.localStorage.getItem(STORAGE_KEY);
      if (savedGuestsRaw) {
        const parsed = JSON.parse(savedGuestsRaw) as SavedGuest[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setGuests(parsed);
        }
      }
      const savedUrl = window.localStorage.getItem(URL_STORAGE_KEY);
      if (savedUrl) {
        setBaseUrl(savedUrl);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Auto-save guests whenever list changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
    } catch {
      // Ignore storage quota errors
    }
  }, [guests, hydrated]);

  // Auto-save baseUrl
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(URL_STORAGE_KEY, baseUrl);
    } catch {
      // Ignore storage errors
    }
  }, [baseUrl, hydrated]);

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newName.trim();
    if (!trimmedName) return;

    const trimmedPlace = newPlace.trim() || "Di Tempat";
    const slug = toSlug(trimmedName);

    const newItem: SavedGuest = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      place: trimmedPlace,
      slug,
      sent: false,
    };

    // Prepend or append? Append so numbering matches the committee's growing list!
    setGuests((prev) => [...prev, newItem]);
    setNewName("");
    setNewPlace("");
    setJustAddedName(trimmedName);
    window.setTimeout(() => setJustAddedName(null), 2500);
  };

  const handleDeleteGuest = (id: string) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  const handleToggleSent = (id: string) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, sent: !g.sent } : g))
    );
  };

  const handleResetDefaults = () => {
    if (
      window.confirm(
        "Kembalikan daftar tamu ke 10 tamu awal? Tamu tambahan yang Anda ketik akan dihapus dari browser ini."
      )
    ) {
      setGuests(getDefaultGuests());
    }
  };

  const buildInviteLink = (guest: SavedGuest) => {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    const matchedVip = VIP_GUESTS.find((v) => v.slug === guest.slug);
    if (matchedVip) {
      return `${cleanBase}/u/${matchedVip.slug}`;
    }
    const baseGuestUrl = `${cleanBase}/u/${guest.slug}`;
    if (guest.place && guest.place !== "Di Tempat") {
      return `${baseGuestUrl}?di=${encodeURIComponent(guest.place)}`;
    }
    return baseGuestUrl;
  };

  const buildWaMessage = (guest: SavedGuest) => {
    const link = buildInviteLink(guest);
    return `Shalom Yth. ${guest.name} ✨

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

  const sentCount = guests.filter((g) => g.sent).length;

  return (
    <div className="min-h-screen bg-[#24050A] px-5 py-10 text-[#FFF8F0]">
      <div className="mx-auto max-w-xl space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#F2CA50] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Undangan
          </Link>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs text-[#D0C5AF]/75 hover:text-[#F2CA50] transition"
            title="Kembalikan ke 10 daftar awal"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Daftar
          </button>
        </div>

        <div>
          <h1 className="font-serif text-3xl font-semibold text-[#F2CA50]">
            Daftar Undangan Khusus &amp; WA Blast
          </h1>
          <p className="mt-1.5 text-sm text-[#D0C5AF]">
            Ketik tujuan surat/tamu baru lalu tekan <strong>Enter</strong> atau{" "}
            <strong>Simpan</strong>. Data otomatis tersimpan di browser ini agar
            tetap ada saat halaman di-refresh.
          </p>
        </div>

        {/* Form Tambah Tamu Baru (Enter / Save -> Auto Persist) */}
        <form
          onSubmit={handleAddGuest}
          className="space-y-4 rounded-2xl border border-[#D4AF37]/40 bg-[#4A0B16]/70 p-5 shadow-[0_12px_32px_rgba(18,2,5,0.5)]"
        >
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#F2CA50]">
              Tujuan Surat / Nama Tamu
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Contoh: Bpk. Yohanis Sekeluarga atau GTM Jemaat Mamasa"
              className="mt-2 w-full rounded-xl border border-[#D4AF37]/40 bg-[#24050A]/85 px-4 py-3 text-sm text-[#FFF8F0] placeholder:text-[#D0C5AF]/45 focus:border-[#F2CA50] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#D0C5AF]">
                Di / Lokasi Tamu (Opsional)
              </label>
              <input
                type="text"
                value={newPlace}
                onChange={(e) => setNewPlace(e.target.value)}
                placeholder="Default: Di Tempat (misal: Limbong Lopi)"
                className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#24050A]/80 px-4 py-2.5 text-sm text-[#FFF8F0] placeholder:text-[#D0C5AF]/45 focus:border-[#F2CA50] focus:outline-none"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={!newName.trim()}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F2CA50] to-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#24050A] shadow-[0_6px_20px_rgba(212,175,55,0.35)] transition hover:brightness-110 active:scale-95 disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
                <span>Simpan</span>
              </button>
            </div>
          </div>

          {justAddedName && (
            <p className="text-xs font-medium text-emerald-300">
              ✓ &ldquo;{justAddedName}&rdquo; tersimpan &amp; URL khusus siap
              dibagikan di daftar bawah!
            </p>
          )}
        </form>

        {/* Pengaturan Base URL (ringkas) */}
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#4A0B16]/40 px-4 py-3">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#D0C5AF]">
            Domain Website Undangan
          </label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://gmpuagapemamasa.site"
            className="mt-1.5 w-full rounded-lg border border-[#D4AF37]/25 bg-[#24050A]/70 px-3 py-2 text-xs text-[#FFF8F0] focus:border-[#F2CA50] focus:outline-none"
          />
        </div>

        {/* Daftar URL Tersimpan */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D0C5AF]">
            <span>Daftar Tersimpan ({guests.length} tamu)</span>
            <span className="text-[#F2CA50]">
              Terkirim: {sentCount}/{guests.length}
            </span>
          </div>

          {guests.map((guest, idx) => {
            const link = buildInviteLink(guest);
            const msg = buildWaMessage(guest);
            const waShareUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            const linkKey = `link-${guest.id}`;
            const msgKey = `msg-${guest.id}`;

            return (
              <div
                key={guest.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 transition ${
                  guest.sent
                    ? "border-emerald-500/35 bg-[#2F0B14]/65 opacity-85"
                    : "border-[#D4AF37]/30 bg-[#4A0B16]/55"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-serif text-base font-semibold text-[#FFF8F0]">
                        {idx + 1}. {guest.name}
                      </p>
                      {guest.place && guest.place !== "Di Tempat" && (
                        <span className="rounded-full border border-[#D4AF37]/35 bg-[#24050A]/60 px-2 py-0.5 text-[10px] text-[#FFE088]">
                          {guest.place}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#F2CA50]/85">
                      {link}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteGuest(guest.id)}
                    aria-label={`Hapus ${guest.name}`}
                    title="Hapus dari daftar"
                    className="rounded-lg p-1.5 text-[#D0C5AF]/60 hover:bg-red-500/20 hover:text-red-300 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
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
                    onClick={() => {
                      if (!guest.sent) handleToggleSent(guest.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#24050A] hover:brightness-110"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Kirim WA
                  </a>

                  <button
                    type="button"
                    onClick={() => handleToggleSent(guest.id)}
                    className={`ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                      guest.sent
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                        : "border border-[#D4AF37]/25 text-[#D0C5AF]/75 hover:text-[#FFF8F0]"
                    }`}
                  >
                    <Check className="h-3 w-3" />
                    {guest.sent ? "Sudah Dikirim" : "Tandai Terkirim"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
