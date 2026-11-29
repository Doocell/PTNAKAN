import { cache } from "react";

export const HERO_STATS = [
  { value: "50+", label: "Kolam Lele Terpasang", tone: "ink" },
  { value: "99.4%", label: "Uptime Sensor LoRa", tone: "blue" },
  { value: "s.d 22%", label: "Penghematan Pakan", tone: "green" }
];

export const POND_OPTIONS = [
  { id: "B3", label: "Kolam B3 • Induk Lele" },
  { id: "A1", label: "Kolam A1 • Pembesaran" },
  { id: "C2", label: "Kolam C2 • Unit Baru" },
  { id: "D4", label: "Kolam D4 • Sensor Offline" }
];

const POND_TELEMETRY_MAP = new Map([
  [
    "B3",
    {
      pondId: "B3",
      pondName: "Kolam B3 • Induk Lele",
      state: "live",
      headerStatus: "Aktif Real-Time (LoRa & WiFi)",
      metrics: [
        {
          id: "temp",
          icon: "thermostat",
          tone: "blue",
          badge: "AMAN",
          label: "Suhu Air",
          value: "28.4°C",
          unit: "",
          footnote: "Opt: 27 s.d. 30°C"
        },
        {
          id: "ph",
          icon: "ph",
          tone: "green",
          badge: "SEHAT",
          label: "Derajat pH",
          value: "7.2 pH",
          unit: "",
          footnote: "Netral seimbang"
        },
        {
          id: "do",
          icon: "waves",
          tone: "blue-bright",
          badge: "OPTIMAL",
          label: "Oksigen (DO)",
          value: "5.5",
          unit: "mg/L",
          footnote: ">4.0 Standar"
        }
      ],
      cattle: {
        title: "NAKAN Ternak: Penggembalaan Blok Timur",
        activeLabel: "3 Aktif",
        collars: [
          { id: "#SP-04", slot: "one" },
          { id: "#SP-12", slot: "two" },
          { id: "#SP-19", slot: "three" }
        ],
        batteryPct: "94%",
        batteryLife: "Tahan 6 bln",
        geofenceStatus: "Area Geofence: Aman"
      },
      feederNotice: "Pakan otomatis terjadwal 16:30 WIB (Takaran: 4.5 kg)"
    }
  ],
  [
    "A1",
    {
      pondId: "A1",
      pondName: "Kolam A1 • Pembesaran",
      state: "live",
      headerStatus: "Aktif Real-Time (Gateway LoRa)",
      metrics: [
        {
          id: "temp",
          icon: "thermostat",
          tone: "blue",
          badge: "AMAN",
          label: "Suhu Air",
          value: "29.1°C",
          unit: "",
          footnote: "Opt: 27 s.d. 30°C"
        },
        {
          id: "ph",
          icon: "ph",
          tone: "green",
          badge: "SEHAT",
          label: "Derajat pH",
          value: "7.0 pH",
          unit: "",
          footnote: "Netral stabil"
        },
        {
          id: "do",
          icon: "waves",
          tone: "blue-bright",
          badge: "OPTIMAL",
          label: "Oksigen (DO)",
          value: "5.8",
          unit: "mg/L",
          footnote: ">4.0 Standar"
        }
      ],
      cattle: {
        title: "NAKAN Ternak: Kandang Komunal Utara",
        activeLabel: "3 Aktif",
        collars: [
          { id: "#SP-02", slot: "one" },
          { id: "#SP-08", slot: "two" },
          { id: "#SP-15", slot: "three" }
        ],
        batteryPct: "91%",
        batteryLife: "Tahan 6 bln",
        geofenceStatus: "Area Geofence: Aman"
      },
      feederNotice: "Pakan sore selesai ditebar 16:00 WIB (Takaran: 6.0 kg)"
    }
  ],
  [
    "C2",
    {
      pondId: "C2",
      pondName: "Kolam C2 • Unit Baru",
      state: "empty",
      headerStatus: "Menunggu Pemasangan Sensor",
      emptyInfo: {
        title: "Belum ada probe sensor terhubung di Kolam C2",
        description:
          "Unit kolam baru sudah terdaftar, tetapi modul ESP32 belum dipasangkan di tepi kolam. Jadwalkan instalasi bersama teknisi lapangan NAKAN."
      }
    }
  ],
  [
    "D4",
    {
      pondId: "D4",
      pondName: "Kolam D4 • Sensor Offline",
      state: "error",
      headerStatus: "Peringatan: Sensor Tidak Merespons",
      errorInfo: {
        title: "Transmisi LoRa Kolam D4 terputus sejak 14 menit lalu",
        description:
          "Paket telemetri gagal diterima gateway akibat catu daya panel surya menurun atau antena tertutup ranting. Periksa konektor daya node kolam."
      }
    }
  ]
]);

export const getPondTelemetry = cache((pondId = "B3") => {
  return POND_TELEMETRY_MAP.get(pondId) || null;
});

export const VALUE_PROPOSITIONS = [
  {
    id: "realtime",
    icon: "monitoring",
    iconBoxTone: "blue",
    title: "Berbasis Data Real-Time",
    description:
      "Kurangi risiko kematian ikan dan pantau kondisi ternak langsung dari HP. Dapatkan notifikasi instan saat parameter kritis keluar batas normal.",
    chipIcon: "bolt",
    chipTone: "blue",
    chipLabel: "Deteksi Dini Masalah"
  },
  {
    id: "tailored",
    icon: "tune",
    iconBoxTone: "green",
    title: "Solusi Sesuai Kebutuhan",
    description:
      "Kami bukan pabrik alat massal, sistem dirancang khusus mengikuti kondisi kolam dan kandang Anda, mulai dari 2 kolam rakyat hingga puluhan hektar.",
    chipIcon: "aspect",
    chipTone: "green",
    chipLabel: "Skalabilitas Fleksibel"
  },
  {
    id: "mentoring",
    icon: "support",
    iconBoxTone: "slate",
    title: "Pendampingan Lapangan",
    description:
      "Dilengkapi pelatihan teknis ramah petani dan peternak agar teknologi mudah dipakai sehari-hari tanpa kebingungan operasional.",
    chipIcon: "verified",
    chipTone: "neutral",
    chipLabel: "Dukungan Purna Jual & Servis"
  }
];

export const PRODUCTS = [
  {
    id: "akua",
    commodityOption: "NAKAN Akua (Kolam Lele & Nila)",
    badgeIcon: "water",
    badgeTone: "blue",
    badgeLabel: "Produk Utama • Perikanan",
    domainLabel: "Kolam Lele & Nila",
    domainTone: "blue",
    title: "NAKAN Akua",
    description:
      "Sistem monitoring kolam lele secara real-time untuk menjaga kualitas air dan efisiensi pakan.",
    checkpoints: [
      "Pantau suhu, pH, & oksigen terlarut (DO) 24/7 otomatis.",
      "Notifikasi peringatan otomatis ke WhatsApp & aplikasi HP jika air kritis.",
      "Pengatur pakan otomatis (smart auto-feeder) berbasis ESP32 terukur.",
      "Dashboard web & mobile dengan grafik riwayat panen dan FCR."
    ],
    specs: [
      { value: "IP68", label: "Sensor Waterproof", tone: "ink" },
      { value: "ESP32", label: "Ultra-Low Power", tone: "blue" },
      { value: "AI FCR", label: "Takaran Pakan", tone: "green" }
    ],
    ctaLabel: "Pelajari NAKAN Akua",
    ctaTone: "blue",
    modalSummary:
      "Paket NAKAN Akua menggabungkan node sensor kualitas air tahan rendam IP68 dan pengumpan pakan otomatis terkalibrasi untuk kolam terpal, beton, maupun tanah.",
    modalSpecs: [
      "Parameter Sensor: Suhu air (±0.2°C), derajat pH (0 s.d. 14), dan Dissolved Oxygen terkalibrasi.",
      "Konektivitas: WiFi langsung ke router kolam atau radio LoRa untuk area minim sinyal seluler.",
      "Otomasi Pakan: Penjadwalan jam tebar dan pencatatan rasio konversi pakan (FCR) per siklus panen."
    ]
  },
  {
    id: "ternak",
    commodityOption: "NAKAN Ternak (Peternakan Sapi)",
    badgeIcon: "pets",
    badgeTone: "green",
    badgeLabel: "Peternakan Sapi",
    domainLabel: "Ruminansia Presisi",
    domainTone: "green",
    title: "NAKAN Ternak",
    description:
      "Kalung pintar pelacak sapi untuk memantau lokasi gembala dan mendeteksi aktivitas tidak normal.",
    checkpoints: [
      "Pelacakan lokasi GPS akurat dengan radius geofencing aman.",
      "Deteksi pola gerak via akselerometer (deteksi birahi & indikasi sakit).",
      "Koneksi hemat daya jarak jauh (LoRa P2P & jaringan GSM 4G multi-operator).",
      "Dashboard peta interaktif multi-ternak & baterai tahan hingga 6 bulan."
    ],
    specs: [
      { value: "IP67", label: "Tahan Hujan Tropis", tone: "ink" },
      { value: "15 km", label: "Jangkauan LoRa", tone: "green" },
      { value: "6 Bulan", label: "Baterai Tahan Lama", tone: "blue" }
    ],
    ctaLabel: "Pelajari NAKAN Ternak",
    ctaTone: "green",
    modalSummary:
      "Kalung telemetri NAKAN Ternak dirancang dengan sabuk nilon tahan cuaca tropis IP67 untuk penggembalaan terbuka maupun kandang komunal.",
    modalSpecs: [
      "Geofencing Aktif: Peringatan otomatis di HP saat ternak keluar dari batas poligon padang gembala.",
      "Sensor Gerak 3-Axis: Memantau perubahan pola jalan, waktu rebah, indikasi birahi, atau gejala lesu.",
      "Manajemen Daya: Interval kirim adaptif yang menghemat baterai hingga 6 bulan pemakaian."
    ]
  }
];

export const IMPLEMENTATION_STEPS = [
  {
    step: "01",
    tone: "green",
    title: "Konsultasi",
    description:
      "Analisis mendalam mengenai kebutuhan kolam atau peternakan, kondisi listrik, dan target panen Anda."
  },
  {
    step: "02",
    tone: "blue",
    title: "Perancangan",
    description:
      "Perakitan konfigurasi sensor, mikrokontroler, serta protokol komunikasi (WiFi/LoRa) sesuai skala usaha."
  },
  {
    step: "03",
    tone: "green",
    title: "Pemasangan",
    description:
      "Instalasi perangkat di kolam atau kandang, kalibrasi probe sensor, dan integrasi akun dashboard."
  },
  {
    step: "04",
    tone: "dark",
    title: "Pendampingan",
    description:
      "Pelatihan penggunaan harian, interpretasi data grafik, dan layanan perawatan berkala oleh tim ahli."
  }
];

export const MISSION_ITEMS = [
  {
    id: "affordable",
    icon: "price_check",
    tone: "green",
    title: "Teknologi Terjangkau",
    description:
      "Mengembangkan perangkat IoT hemat biaya yang sangat mudah digunakan peternak dari segala latar belakang."
  },
  {
    id: "data-driven",
    icon: "query_stats",
    tone: "blue",
    title: "Keputusan Berbasis Data",
    description:
      "Membantu peternak beralih dari kebiasaan insting ke keputusan budidaya berbasis data sensor presisi tinggi."
  },
  {
    id: "field-support",
    icon: "handshake",
    tone: "tertiary",
    title: "Pendampingan Lapangan Total",
    description:
      "Memberikan edukasi dan pendampingan tatap muka berkelanjutan hingga mandiri mengoperasikan sistem."
  },
  {
    id: "sustainable",
    icon: "eco",
    tone: "green",
    title: "Praktik Berkelanjutan",
    description:
      "Mendorong efisiensi pakan, konservasi air kolam, dan kesejahteraan hewan ternak yang ramah lingkungan."
  }
];
