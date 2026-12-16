export const EVENT_CONFIG = {
  churchName: "Gereja Kristen Kasih Karunia",
  churchShortName: "GKKK Jakarta",
  eventTitle: "Ibadah Perayaan Natal 2026",
  themeLabel: "TEMA NATAL",
  themeTitle: "Terang yang Bercahaya dalam Kegelapan",
  bibleVerse: "Yohanes 1:5",
  bibleQuote:
    "Terang itu bercahaya di dalam kegelapan dan kegelapan itu tidak menguasainya.",
  nativityImageUrl: "/images/bayi-yesus.jpg",

  // Format ISO dengan timezone WIB (+07:00)
  startDateIso: "2026-12-25T17:00:00+07:00",
  endDateIso: "2026-12-25T19:30:00+07:00",
  displayDate: "Jumat, 25 Desember 2026",
  displayTime: "17.00 WIB — Selesai",
  dressCode: "Bernuansa Natal (Biru Malam, Emas, atau Putih)",

  pastor: {
    name: "Pdt. Andreas Wijaya, M.Th.",
    role: "Gembala Sidang",
    photoUrl: "/images/pendeta.jpg",
    greeting:
      "Dengan penuh sukacita dan kasih Kristus, kami mengundang Bapak/Ibu beserta seluruh keluarga untuk hadir bersama-sama merayakan kelahiran Sang Terang Dunia dalam ibadah malam Natal yang penuh damai dan pengharapan.",
  },

  location: {
    venueName: "Gedung Gereja Kristen Kasih Karunia",
    address: "Jl. Damai Sejahtera No. 25, Kebayoran Baru, Jakarta Selatan 12160",
    // Google Maps Embed URL (bisa diganti langsung dari menu Share -> Embed a map di Google Maps)
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=-6.2442,106.7975&z=16&output=embed",
    // Tautan navigasi langsung ke aplikasi Google Maps di HP
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=-6.2442,106.7975",
    parkingNote: "Tersedia area parkir luas di halaman samping gereja.",
  },

  // Opsional: nomor WhatsApp sekretariat untuk tombol RSVP via WA (format 628xxx tanpa +)
  whatsappNumber: "6281234567890",

  footerNote: "Damai dan sukacita Natal menyertai kita semua.",
  year: "2026",
} as const;
