export const EVENT_CONFIG = {
  churchName: "Gereja Masehi Protestan Umum (GMPU) Agape Mamasa",
  churchShortName: "GMPU Agape Mamasa",
  logoUrl: "/images/logo-gereja.png",
  audioUrl: "/audio/silent-night.mp3",

  // TODO: Sesuaikan tema natal & kata-kata resmi setelah informasi final tersedia
  eventTitle: "Ibadah Perayaan Natal 2026",
  themeLabel: "TEMA NATAL",
  themeTitle: "Terang yang Bercahaya dalam Kegelapan",
  bibleVerse: "Yohanes 1:5",
  bibleQuote:
    "Terang itu bercahaya di dalam kegelapan dan kegelapan itu tidak menguasainya.",
  nativityImageUrl: "/images/bayi-yesus.webp",

  // Format ISO dengan timezone WITA (+08:00 — Mamasa, Sulawesi Barat)
  startDateIso: "2026-12-25T17:00:00+08:00",
  endDateIso: "2026-12-25T19:30:00+08:00",
  displayDate: "Jumat, 25 Desember 2026",
  displayTime: "17.00 WITA — Selesai",
  dressCode: "Bernuansa Natal (Merah, Emas, atau Putih)",

  pastor: {
    name: "Pdt. Simon Taris, S.Th.",
    role: "Gembala Sidang",
    photoUrl: "/images/pendeta.webp",
    // TODO: Sesuaikan kata sambutan pendeta jika sudah ada teks resmi
    greeting:
      "Dengan penuh sukacita dan kasih Kristus, kami mengundang Bapak/Ibu beserta seluruh keluarga untuk hadir bersama-sama merayakan kelahiran Sang Terang Dunia dalam ibadah perayaan Natal yang penuh damai dan pengharapan.",
  },

  location: {
    venueName: "Gereja Masehi Protestan Umum (GMPU) Agape Mamasa",
    address: "Jemaat GMPU Agape, Kabupaten Mamasa, Sulawesi Barat",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=-2.9472189,119.3841699&z=17&output=embed",
    googleMapsLink: "https://maps.app.goo.gl/HtmsqVDWcMbX2Uc48",
    parkingNote: "Klik tombol di bawah untuk petunjuk arah langsung via Google Maps.",
  },

  contactPerson: {
    title: "Contact Person Ibadah",
    displayNumber: "+62 823-4761-3970",
    whatsappNumber: "6282347613970",
  },

  footerNote: "Damai dan sukacita Natal menyertai kita semua.",
  year: "2026",
} as const;
