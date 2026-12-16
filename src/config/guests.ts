export interface VipGuest {
  slug: string;
  name: string;
  place: string;
}

export const VIP_GUESTS: VipGuest[] = [
  {
    slug: "gmpu-agape-satanetean",
    name: "GMPU Agape Satanetean",
    place: "Di Tempat",
  },
  {
    slug: "gpdi-sumber-kasih",
    name: "GPDI Sumber Kasih",
    place: "Limbong Lopi",
  },
  {
    slug: "gpt-moria-tatoa",
    name: "GPT Moria Tatoa'",
    place: "Di Tempat",
  },
  {
    slug: "camat-tawalian",
    name: "Camat Tawalian",
    place: "Di Tempat",
  },
  {
    slug: "gmpu-sion-bonehau",
    name: "GMPU Sion Bonehau",
    place: "Di Tempat",
  },
  {
    slug: "stt-arastamar",
    name: "STT Arastamar",
    place: "Di Tempat",
  },
  {
    slug: "kepala-puskesmas-sespa",
    name: "Kepala Puskesmas Sespa",
    place: "Di Tempat",
  },
  {
    slug: "mama-kelen-sekeluarga",
    name: "Mama Kelen Sekeluarga",
    place: "Di Tempat",
  },
  {
    slug: "kepala-desa-satanetean",
    name: "Kepala Desa Satanetean",
    place: "Di Tempat",
  },
  {
    slug: "ketua-1-gtm",
    name: "Ketua 1 GTM",
    place: "Di Tempat",
  },
];

export function findVipGuestBySlug(slug: string): VipGuest | undefined {
  const normalized = slug.trim().toLowerCase();
  return VIP_GUESTS.find((g) => g.slug === normalized);
}

export function slugToDisplayName(slug: string): string {
  return decodeURIComponent(slug)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}
