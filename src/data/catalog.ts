/**
 * ============================================================================
 * PUSAT DATA & URL GAMBAR — RUMAH TERAPI KRETEK MAHKOTA BEKASI
 * Ganti URL gambar, nomor WhatsApp, harga, atau daftar layanan di file ini.
 * ============================================================================
 */

export const IMAGES = {
  // Logo & poster resmi (termasuk alamat & nomor telepon)
  logoPoster: "/assets/aistudio/4552a21c-2cb6-40fc-902c-dedd7f7c6ff5_a067c7ff.jpeg",
  logoNavbar: "/assets/aistudio/4552a21c-2cb6-40fc-902c-dedd7f7c6ff5_a067c7ff.jpeg",
  logoHero: "/assets/aistudio/4552a21c-2cb6-40fc-902c-dedd7f7c6ff5_a067c7ff.jpeg",

  // Kosongkan string jika ingin memakai latar ungu animasi bawaan
  heroBackground: "",

  // Foto asli terapis (ditampilkan di hero)
  therapistMale: "/assets/aistudio/545b9d16-801a-41fe-adc7-0470d2de49a7_93b42207.jpeg",
  therapistFemale: "/assets/aistudio/05af1772-6c1c-4f94-876c-8829dac11347_2a910356.jpeg",

  // Foto gabungan kedua minyak racikan (untuk bagian info minyak)
  oilDuo: "/assets/aistudio/1457211a-1b9a-4aa5-a72a-92592b646f94_b0bca753.jpeg",

  // Foto tiap layanan pijat & produk minyak racikan (ganti di sini jika mau update foto)
  services: {
    "pria-pijat-tradisional": "/src/assets/images/spa_tradisional_1797676037423.jpg",
    "pria-pijat-bekam": "/src/assets/images/massage_bekam_1797675603129.jpg",
    "pria-bekam": "/src/assets/images/massage_bekam_1797675603129.jpg",
    "pria-pijat-kretek": "/src/assets/images/spa_kretek_1797676037411.jpg",
    "pria-terapi-listrik": "/src/assets/images/spa_listrik_1797676037478.jpg",

    "wanita-pijat-tradisional": "/src/assets/images/spa_tradisional_1797676037423.jpg",
    "wanita-pijat-lulur": "/src/assets/images/massage_lulur_1797675602665.jpg",
    "wanita-pijat-bayi": "/src/assets/images/spa_bayi_1797676036365.jpg",
    "wanita-pijat-bekam": "/src/assets/images/massage_bekam_1797675603129.jpg",
    "wanita-bekam": "/src/assets/images/massage_bekam_1797675603129.jpg",
    "wanita-pijat-hot-stone": "/src/assets/images/massage_hotstone_1797675602538.jpg",
    "wanita-pijat-keluhan": "/src/assets/images/spa_tradisional_1797676037423.jpg",
    "wanita-terapi-listrik": "/src/assets/images/spa_listrik_1797676037478.jpg",

    "minyak-relaksasi": "/assets/aistudio/b958c8dd-61b6-4192-b135-5cfb37e9ea05_1265473a.jpeg",
    "minyak-super-hangat": "/assets/aistudio/291ae38c-e8dc-4d77-b9d3-209fde720d7c_5e3f3ac4.jpeg",
  } as Record<string, string>,
};

export interface WhatsAppNumber {
  id: string;
  label: string;
  display: string;
  wa: string;
  note: string;
}

export const BUSINESS_INFO = {
  brandShort: "Mahkota Bekasi",
  name: "Rumah Terapi Kretek Mahkota Bekasi",
  byline: "by Ki Slamet",
  slogan: "Anda puas, kami pun senang",
  introLine: "Badan pegal? Mampir dulu, atau kami yang datang ke rumah.",
  homeServiceLabel: "Home Service Tersedia",
  address:
    "Perum Mahkota Indah, Jl. Wahana Bakti Blok GA.1 No.16, RT. 10 / RW.09, Mangun Jaya, Tambun, Bekasi 17510",
  areaNote: "Melayani kunjungan langsung ke tempat dan panggilan rumah (home service) area Bekasi & sekitarnya.",
  whatsappNumbers: [
    {
      id: "wa-pria",
      label: "Pria (Ki Slamet)",
      display: "0818-149-559",
      wa: "62818149559",
      note: "Reservasi khusus pria",
    },
    {
      id: "wa-wanita",
      label: "Wanita",
      display: "0821-2856-6897",
      wa: "6282128566897",
      note: "Reservasi khusus wanita",
    },
  ] as WhatsAppNumber[],
};

export const MARQUEE_ITEMS = [
  "Pijat Tradisional",
  "Bekam",
  "Pijat Kretek",
  "Hot Stone",
  "Terapi Listrik",
  "Minyak Racikan",
];

export type ServiceCategory = "Pria" | "Wanita" | "Minyak";
export type TherapyCategory = "Pria" | "Wanita";
export type FilterCategory = "Semua" | TherapyCategory;

export interface ServiceVariant {
  id: string;
  label: string;
  price: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  /** Label motif visual untuk membedakan kartu layanan secara halus */
  visualKind:
    | "tradisional"
    | "kretek"
    | "bekam"
    | "listrik"
    | "lulur"
    | "bayi"
    | "hotstone"
    | "keluhan"
    | "oil-relax"
    | "oil-strong";
  /** Hanya untuk minyak (mis. "100 ml") */
  unitNote?: string;
  /** Varian durasi atau paket */
  variants: ServiceVariant[];
}

export const SERVICES: ServiceItem[] = [
  // ===================== KHUSUS PRIA =====================
  {
    id: "pria-pijat-tradisional",
    name: "Pijat Tradisional",
    category: "Pria",
    description: "Urut menyeluruh dengan tekanan pas untuk melepas pegal harian.",
    visualKind: "tradisional",
    variants: [
      { id: "60", label: "60 menit", price: 100000 },
      { id: "90", label: "90 menit", price: 150000 },
      { id: "120", label: "120 menit", price: 200000 },
    ],
  },
  {
    id: "pria-pijat-bekam",
    name: "Pijat Bekam",
    category: "Pria",
    description: "Paduan pijat relaksasi dan bekam supaya badan terasa lebih ringan.",
    visualKind: "bekam",
    variants: [
      { id: "60", label: "60 menit", price: 150000 },
      { id: "90", label: "90 menit", price: 200000 },
      { id: "120", label: "120 menit", price: 250000 },
    ],
  },
  {
    id: "pria-bekam",
    name: "Bekam",
    category: "Pria",
    description: "Pilihan bekam kering atau basah dengan alat bersih dan rapi.",
    visualKind: "bekam",
    variants: [
      { id: "kering", label: "Bekam Kering · 30 menit", price: 50000 },
      { id: "basah", label: "Bekam Basah · 45–60 menit", price: 100000 },
    ],
  },
  {
    id: "pria-pijat-kretek",
    name: "Pijat Kretek",
    category: "Pria",
    description: "Pijat dan peregangan lembut untuk mengurangi rasa kaku di tubuh.",
    visualKind: "kretek",
    variants: [
      { id: "60", label: "60 menit", price: 150000 },
      { id: "90", label: "90 menit", price: 200000 },
      { id: "120", label: "120 menit", price: 250000 },
    ],
  },
  {
    id: "pria-terapi-listrik",
    name: "Terapi Listrik",
    category: "Pria",
    description: "Sesi terapi dengan aliran lembut untuk membantu otot lebih rileks.",
    visualKind: "listrik",
    variants: [{ id: "standar", label: "1 sesi terapi", price: 100000 }],
  },

  // ===================== KHUSUS WANITA =====================
  {
    id: "wanita-pijat-tradisional",
    name: "Pijat Tradisional",
    category: "Wanita",
    description: "Pijat hangat dan nyaman oleh terapis wanita untuk melepas lelah.",
    visualKind: "tradisional",
    variants: [
      { id: "60", label: "60 menit", price: 100000 },
      { id: "90", label: "90 menit", price: 150000 },
      { id: "120", label: "120 menit", price: 200000 },
    ],
  },
  {
    id: "wanita-pijat-lulur",
    name: "Pijat Lulur",
    category: "Wanita",
    description: "Pijat relaksasi dilanjut lulur lembut agar kulit terasa halus.",
    visualKind: "lulur",
    variants: [
      { id: "60", label: "60 menit", price: 120000 },
      { id: "90", label: "90 menit", price: 170000 },
      { id: "120", label: "120 menit", price: 220000 },
    ],
  },
  {
    id: "wanita-pijat-bayi",
    name: "Pijat Bayi",
    category: "Wanita",
    description: "Sentuhan pelan dan lembut khusus kenyamanan si kecil.",
    visualKind: "bayi",
    variants: [
      { id: "30", label: "30 menit", price: 75000 },
      { id: "45", label: "45 menit", price: 100000 },
    ],
  },
  {
    id: "wanita-pijat-bekam",
    name: "Pijat Bekam",
    category: "Wanita",
    description: "Kombinasi pijat nyaman dan bekam oleh terapis wanita.",
    visualKind: "bekam",
    variants: [
      { id: "60", label: "60 menit", price: 150000 },
      { id: "90", label: "90 menit", price: 200000 },
      { id: "120", label: "120 menit", price: 250000 },
    ],
  },
  {
    id: "wanita-bekam",
    name: "Bekam",
    category: "Wanita",
    description: "Tersedia bekam kering atau basah yang tenang dan terjaga privasinya.",
    visualKind: "bekam",
    variants: [
      { id: "kering", label: "Bekam Kering · 30 menit", price: 50000 },
      { id: "basah", label: "Bekam Basah · 45–60 menit", price: 100000 },
    ],
  },
  {
    id: "wanita-pijat-hot-stone",
    name: "Pijat Hot Stone",
    category: "Wanita",
    description: "Batu hangat dipadukan pijat lembut untuk rasa tenang lebih dalam.",
    visualKind: "hotstone",
    variants: [
      { id: "60", label: "60 menit", price: 150000 },
      { id: "90", label: "90 menit", price: 200000 },
      { id: "120", label: "120 menit", price: 250000 },
    ],
  },
  {
    id: "wanita-pijat-keluhan",
    name: "Pijat Keluhan",
    category: "Wanita",
    description: "Fokus relaksasi area belikat, pinggang, punggung, dan sendi.",
    visualKind: "keluhan",
    variants: [
      { id: "30", label: "30 menit", price: 75000 },
      { id: "60", label: "60 menit", price: 100000 },
      { id: "90", label: "90 menit", price: 130000 },
    ],
  },
  {
    id: "wanita-terapi-listrik",
    name: "Terapi Listrik",
    category: "Wanita",
    description: "Sesi terapi dengan aliran lembut ditangani terapis wanita.",
    visualKind: "listrik",
    variants: [{ id: "standar", label: "1 sesi terapi", price: 100000 }],
  },

  // ===================== MINYAK RACIKAN =====================
  {
    id: "minyak-relaksasi",
    name: "Minyak Terapi Relaksasi",
    category: "Minyak",
    unitNote: "100 ml · Ongkir terpisah",
    description:
      "Sensasi hangat nyaman dan lembut. Membantu relaksasi, meredakan pegal, kaku, dan lelah otot. Cocok untuk pijat relaksasi dan perawatan harian.",
    visualKind: "oil-relax",
    variants: [{ id: "100ml", label: "Botol 100 ml", price: 35000 }],
  },
  {
    id: "minyak-super-hangat",
    name: "Minyak Terapi Super Hangat",
    category: "Minyak",
    unitNote: "100 ml · Ongkir terpisah",
    description:
      "Sensasi hangat lebih kuat dan tahan lama. Memberi kenyamanan pada otot dan sendi yang pegal, cocok jadi pendamping pijat terapi dan untuk setelah aktivitas berat.",
    visualKind: "oil-strong",
    variants: [{ id: "100ml", label: "Botol 100 ml", price: 40000 }],
  },
];

export const THERAPY_SERVICES: ServiceItem[] = SERVICES.filter(
  (item) => item.category !== "Minyak"
);

export const OIL_PRODUCTS: ServiceItem[] = SERVICES.filter(
  (item) => item.category === "Minyak"
);

export const OIL_HIGHLIGHTS = [
  "Diracik dengan perhatian pada kenyamanan",
  "Ada dua pilihan sensasi hangat",
  "Praktis untuk pijat dan relaksasi",
  "Cocok untuk pribadi maupun praktisi terapis",
];

export const OIL_DISCLAIMER =
  "Gunakan hanya untuk pemakaian luar. Hindari area mata dan luka terbuka. Hentikan pemakaian jika iritasi. Ini minyak pijat, bukan obat.";

export const WHY_US_ITEMS = [
  {
    number: "01",
    title: "Terapis pria & wanita terpisah",
    text: "Pelanggan pria dilayani Ki Slamet, pelanggan wanita dilayani terapis wanita. Lebih nyaman dan tenang.",
  },
  {
    number: "02",
    title: "Bisa mampir atau home service",
    text: "Datang langsung ke tempat di Tambun, Bekasi, atau pesan panggilan rumah untuk area sekitar.",
  },
  {
    number: "03",
    title: "Pilihan durasi fleksibel",
    text: "Tersedia sesi 30 hingga 120 menit sesuai waktu luang dan rasa pegal yang ingin diredakan.",
  },
  {
    number: "04",
    title: "Harga jelas sebelum pesan",
    text: "Semua tarif tertera rapi dari awal. Pilih layanan di keranjang, lalu konfirmasi cepat ke WhatsApp.",
  },
];

export interface CartItem {
  key: string; // `${serviceId}__${variantId}`
  serviceId: string;
  variantId: string;
  name: string;
  category: ServiceCategory;
  variantLabel: string;
  price: number;
  qty: number;
}

export function formatRupiah(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${formatted}`;
}

export function buildQuickReservationUrl(
  waNumber: string,
  audience?: "Pria" | "Wanita"
): string {
  const msg =
    audience === "Wanita"
      ? "Halo Admin Wanita, saya mau tanya jadwal dan reservasi layanan wanita di Rumah Terapi Kretek Mahkota Bekasi."
      : "Halo Ki Slamet, saya mau tanya jadwal dan reservasi layanan pria di Rumah Terapi Kretek Mahkota Bekasi.";
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
}

export interface OrderFormData {
  name: string;
  visitType: "Datang ke tempat" | "Home service";
  address: string;
  schedule: string;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  form: OrderFormData,
  targetWa?: string
): string {
  const hasOil = items.some((item) => item.category === "Minyak");
  const hasService = items.some((item) => item.category !== "Minyak");
  const isWanitaTarget =
    targetWa === BUSINESS_INFO.whatsappNumbers[1].wa ||
    (!targetWa &&
      items.some((item) => item.category === "Wanita") &&
      !items.some((item) => item.category === "Pria"));
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const lines: string[] = [
    isWanitaTarget
      ? "Halo Admin Wanita Mahkota Bekasi, saya mau pesan:"
      : "Halo Ki Slamet, saya mau pesan:",
  ];

  items.forEach((item, idx) => {
    const subtotal = item.price * item.qty;
    if (item.category === "Minyak") {
      lines.push(
        `${idx + 1}. ${item.name} x${item.qty} — ${formatRupiah(subtotal)}`
      );
    } else {
      lines.push(
        `${idx + 1}. ${item.name} (${item.category}) ${item.variantLabel} x${item.qty} — ${formatRupiah(subtotal)}`
      );
    }
  });

  lines.push(
    `Total: ${formatRupiah(total)}${hasOil ? " (minyak belum termasuk ongkir)" : ""}`
  );
  lines.push(`Nama: ${form.name.trim()}`);

  if (hasService) {
    lines.push(`Layanan: ${form.visitType}`);
  } else {
    lines.push("Pengiriman: Pesan minyak racikan");
  }

  const needsAddress =
    (hasService && form.visitType === "Home service") || hasOil;
  if (needsAddress && form.address.trim()) {
    lines.push(`Alamat: ${form.address.trim()}`);
  }

  if (hasService && form.schedule.trim()) {
    lines.push(`Tanggal & jam: ${form.schedule.trim()}`);
  }

  return lines.join("\n");
}
