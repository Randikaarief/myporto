/**
 * PANDUAN TAMBAH PROYEK OTOMATIS:
 * Cukup tambahkan objek baru di dalam array `myProjects` di bawah ini.
 * Halaman Beranda (3 proyek teratas) & Galeri Proyek (semua proyek + filter kategori)
 * akan otomatis memperbarui tampilan, penomoran (01, 02, ...), dan modal detail.
 *
 * Template cepat:
 * {
 *   title: "NAMA PROYEK",
 *   category: "KATEGORI",
 *   year: "2026",
 *   role: "Peran Anda",
 *   image: "nama-gambar.png",
 *   description: "Deskripsi proyek...",
 *   techStack: ["React JS", "Tailwind CSS"],
 *   highlights: ["Poin keunggulan 1", "Poin keunggulan 2"],
 *   link: "https://..." // isi "#" jika belum ada link live
 * }
 */
const myProjects = [
  {
    title: "SMART PLANT CARE",
    category: "INTERNET OF THINGS",
    year: "2026",
    role: "Hardware Designer – Perancangan & Perakitan Komponen",
    image: "smart-plant-care.jpeg",
    description:
      "Sistem Smart Greenhouse berbasis ESP32 untuk memantau dan mengontrol kondisi tanaman secara otomatis. Saya bertanggung jawab pada perancangan dan perakitan komponen hardware, mulai dari survei kebutuhan, pemilihan komponen, hingga integrasi ESP32 dengan sensor DHT11, Capacitive Soil Moisture Sensor, relay, pompa air, kipas, dan LCD. Sistem ini membaca kelembapan tanah, suhu, dan kelembapan udara, lalu mengaktifkan pompa dan kipas secara otomatis berdasarkan ambang batas, dengan data yang tampil di LCD dan dashboard web.",
    techStack: [
      "ESP32",
      "DHT11",
      "Capacitive Soil Moisture Sensor",
      "Relay Module",
      "Pompa Air & Kipas",
      "LCD",
      "Arduino IDE"
    ],
    highlights: [
      "Merancang dan merakit rangkaian ESP32 dengan sensor, relay, pompa, kipas, dan LCD",
      "Memilih komponen yang efisien dengan total biaya sekitar Rp 529.000",
      "Mengintegrasikan kontrol otomatis penyiraman dan sirkulasi udara berbasis ambang batas",
      "Melakukan pengujian dan kalibrasi sensor agar pembacaan akurat"
    ],
    link: "https://smartplant-care.vercel.app/"
  },
  {
  title: "CineTix — Sistem Pemesanan Tiket Bioskop",
  category: "WEB APPLICATION",
  year: "2026",
  role: "Full-Stack Developer",
  image: "cinetix.png",
  description:
    "Aplikasi pemesanan tiket bioskop full-stack ala TIX ID / CGV dengan fokus pada logika bisnis nyata: konsistensi data transaksional, anti double booking di bawah konkurensi tinggi, auto-expire penguncian kursi, validasi anti-bentrok jadwal studio, dan check-in QR atomik. Pelanggan dapat menjelajahi film dari katalog TMDB, memilih jadwal WIB dan kursi Reguler/VIP, membayar (simulasi atau Midtrans Sandbox), lalu menerima e-ticket QR. Admin memiliki dashboard penjualan & okupansi, manajemen bioskop/studio/denah kursi, penjadwalan anti-bentrok, dan scanner check-in berbasis kamera. Tersedia mode demo 1-klik sebagai Pelanggan atau Admin.",
  techStack: [
    "Go",
    "Gin",
    "pgx/v5",
    "PostgreSQL 16",
    "Next.js 15",
    "TypeScript",
    "Tailwind CSS v4",
    "TanStack Query",
    "JWT (httpOnly Cookie)",
    "Midtrans",
    "TMDB API",
    "OpenAPI/Swagger",
    "Docker Compose",
    "GitHub Actions"
  ],
  highlights: [
    "Anti double booking dua lapis: transaksi dengan row-level locking terurut (SELECT ... ORDER BY id FOR UPDATE untuk mencegah deadlock) ditambah UNIQUE (showtime_id, seat_id) di database yang diterjemahkan menjadi HTTP 409 SEAT_TAKEN; terbukti lewat skrip uji 50 request paralel yang menghasilkan tepat 1 sukses dan 49 penolakan",
    "Auto-expire kursi 10 menit lewat goroutine scheduler per menit dengan pg_try_advisory_xact_lock (aman untuk multi-instance), dipadukan lazy expiry di endpoint baca, serta pembayaran atomik (UPDATE ... WHERE status='pending' AND expires_at > now()) untuk mencegah race antara bayar dan expire",
    "Validasi bentrok jadwal studio memakai GiST exclusion constraint pada tstzrange half-open [), dengan jeda bersih-bersih 15 menit otomatis dan penolakan 409 SHOWTIME_CONFLICT",
    "Check-in QR atomik dengan jendela waktu validasi (2 jam sebelum tayang hingga film selesai), scanner kamera (html5-qrcode) di panel admin, JWT httpOnly cookie dengan RBAC customer/admin, rate limiting, serta pembayaran dual-mode simulation/Midtrans Snap + webhook",
    "Monolit modular Go (auth, movies, cinemas, showtimes, bookings, payments, tickets, admin) dengan integration test PostgreSQL berflag -race, dokumentasi OpenAPI/Swagger, ERD, Docker Compose, dan CI GitHub Actions; frontend polling peta kursi tiap 6 detik dengan navigasi keyboard aksesibel"
  ],
  link: "https://cinetix-udwq.vercel.app/"
},
    {
    title: "Sakinah — Platform Ibadah Digital",
    category: "Mobile & Web Application",
    year: "2026",
    role: "Full-Stack & Mobile Developer",
    image: "sakinah.png",
    description:
      "Aplikasi ibadah digital all-in-one berbasis offline-first (Web PWA & APK Android) yang menggabungkan Mushaf Al-Qur’an 30 juz, pemutar murrotal multi-qari, jadwal sholat standar Kemenag RI, kompas arah kiblat, buku panduan ibadah, doa & dzikir pagi-petang, tasbih digital, kalkulator zakat, dan kalender Hijriah dalam satu ruang yang bersih dan ringan.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "PWA (Workbox)",
      "IndexedDB",
      "Adhan.js",
      "Capacitor Android"
    ],
    highlights: [
      "Arsitektur offline-first dengan bundel 114 surah (6.236 ayat Utsmani, terjemah & tafsir ringkas Kemenag RI), precache Service Worker, penyimpanan lokal IndexedDB, serta ekspor/impor cadangan data JSON lintas perangkat",
      "Pemutar murrotal interaktif multi-qari dengan sorotan ayat aktif di mushaf, unduhan audio offline per surah, sleep timer, mode pengulangan, dan kontrol layar kunci (MediaSession API)",
      "Perhitungan jadwal sholat lokal berbasis astronomi (Kemenag RI untuk zona WIB, WITA, WIT), kompas arah kiblat, jadwal bulanan ekspor CSV, serta notifikasi sholat native di background Android (@capacitor/local-notifications)",
      "Antarmuka adaptif (collapsible left sidebar di desktop & bottom navigation di mobile) dengan tema terang/gelap berbasis token warna OKLCH, font Arab Amiri, dan aksesibilitas WCAG"
    ],
    link: "https://sakinah-nu.vercel.app/"
  },
  {
    "title": "Kembar Jaya Elektronik — Aplikasi Kasir (POS)",
    "category": "Mobile & Web Application",
    "year": "2026",
    "role": "Frontend & Mobile Developer",
    "image": "kasir.png",
    "description": "Aplikasi Point of Sale (POS) dan manajemen stok lintas platform (Web & Android APK) untuk toko Kembar Jaya Elektronik. Mendukung transaksi kasir dengan perhitungan kembalian otomatis, pengelompokan produk per kategori, pencatatan stok masuk cepat, laporan barang keluar per rentang tanggal, serta backup & restore data JSON offline lewat WhatsApp atau file.",
    "techStack": [
      "React 19",
      "Vite 8",
      "Tailwind CSS 4",
      "Lucide React",
      "Capacitor 8",
      "Android (Gradle)",
      "LocalStorage"
    ],
    "highlights": [
      "Kasir (POS) lengkap dengan pencarian produk, pengelompokan & filter kategori, toggle tampilan Grid/List, multi metode pembayaran (Tunai, QRIS, Transfer, Debit/Kredit), hitung kembalian otomatis, dan struk digital",
      "Manajemen barang & stok dengan fitur Quick Stock In langsung dari kartu produk, riwayat barang masuk, serta peringatan otomatis untuk stok menipis",
      "Laporan penjualan & rekap barang keluar dengan filter periode (Hari Ini, 7 Hari Terakhir, Bulan Ini, rentang tanggal custom, Semua Waktu) serta rincian nota per transaksi",
      "Backup & Restore data JSON secara offline melalui menu Kirim/Terima Data (share langsung ke WhatsApp, salin-tempel teks, atau file .json)"
    ],
    "link": "https://kasir-one-nu.vercel.app",
  },
  {
    "title": "DompetKu — Personal Financial Manager",
    "category": "Mobile & Web Application",
    "year": "2026",
    "role": "Frontend & Mobile Developer",
    "image": "nabung.png",
    "description": "Aplikasi pengelola keuangan pribadi lintas platform (Web & Android APK) untuk mencatat pemasukan dan pengeluaran harian, mengatur batas anggaran bulanan per kategori, memantau target tabungan, serta menganalisis laporan arus kas secara privat di penyimpanan lokal perangkat.",
    "techStack": [
      "React 19",
      "React Router 7",
      "Vite 8",
      "CSS3",
      "Recharts",
      "Capacitor 8",
      "Android (Gradle)",
      "LocalStorage"
    ],
    "highlights": [
      "Dashboard real-time dengan sapaan otomatis sesuai waktu, sensor privasi saldo, dan ringkasan arus kas bulanan",
      "Pencatatan transaksi pemasukan/pengeluaran per kategori lengkap dengan fitur pencarian dan filter riwayat",
      "Manajemen anggaran bulanan per kategori dan target tabungan dengan indikator progres serta peringatan batas",
      "Laporan visualisasi grafik interaktif bulanan (Recharts) serta fitur backup & restore data JSON secara offline"
    ],
    "link": "https://personal-finansial-manager.vercel.app"
  },
  {
    "title": "CITA SISWA — Platform Beasiswa & Prestasi",
    "category": "WEB APPLICATION",
    "year": "2026",
    "role": "Frontend & UI/UX Developer",
    "image": "citasiswa.png",
    "description": "Platform web terpadu untuk membantu siswa (khususnya program Beasiswa Desa Jarak, Kediri) menemukan informasi beasiswa dan lomba, memantau riwayat pendaftaran, serta mengajukan review berkas CV dan esai PDF secara privat bersama mentor atau alumni.",
    "techStack": [
      "Laravel 12",
      "PHP 8.2",
      "Blade",
      "Tailwind CSS",
      "Vite",
      "SQLite",
      "Vercel"
    ],
    "highlights": [
      "Katalog beasiswa dan lomba dengan filter kriteria serta pelacakan klik ke situs resmi penyelenggara",
      "Fitur unggah berkas CV/esai (PDF maks. 2 MB) dan pengajuan review langsung ke mentor atau alumni",
      "Sistem multi-role (Siswa, Mentor, Admin) dengan dashboard dan panel manajemen masing-masing",
      "Pelacakan kampanye UTM, analitik funnel pelamar, notifikasi, dan verifikasi email siswa"
    ],
    "link": "https://citasiswa.my.id"
  },
  {
    title: "BOOKSTOREKITA",
    category: "WEB APPLICATION",
    year: "2026",
    role: "UI/UX & Frontend Developer",
    image: "bookstorekita.png",
    description: "Aplikasi web toko buku online dengan konsep antarmuka editorial modern yang memudahkan pengguna menemukan dan membeli buku. Dilengkapi katalog interaktif dengan pencarian judul maupun penulis, filter genre terpusat, keranjang belanja, proses checkout beserta riwayat status pesanan, serta panel admin untuk pengelolaan inventaris dan transaksi.",
    techStack: ["Laravel 12", "Tailwind CSS v4", "Filament 3", "Vite", "SQLite"],
    highlights: [
      "Katalog buku responsif dengan pencarian judul/penulis, filter kategori genre, serta mini-cart popover langsung pada floating navbar",
      "Alur belanja end-to-end mulai dari halaman detail buku, pengelolaan keranjang (tambah, ubah jumlah, hapus), checkout, hingga pelacakan status pesanan",
      "Sistem autentikasi pengguna untuk memisahkan akses pembeli dan administrator secara aman",
      "Dashboard admin berbasis Filament untuk mengelola katalog buku, genre, data pengguna, serta pembaruan status pesanan"
    ],
    link: "https://boockstore.vercel.app/"
  },
  {
    title: "SOAL CERDAS",
    category: "AI WEB APPLICATION",
    year: "2026",
    role: "Full-Stack Web Developer",
    image: "soalcerdas.png",
    description: "Aplikasi web generator soal ujian otomatis berbasis AI yang mengubah materi ajar dalam bentuk teks atau dokumen PDF menjadi paket soal pilihan ganda dan esai lengkap dengan kunci jawaban menggunakan Google Gemini API.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Gemini API", "pdf-parse"],
    highlights: [
      "Input materi fleksibel melalui tempel teks langsung atau unggah PDF (drag-and-drop) yang diekstrak di sisi server menggunakan pdf-parse",
      "Integrasi Google Gemini API (@google/generative-ai) melalui endpoint Next.js API Route (/api/generate) dengan keluaran JSON terstruktur",
      "Kustomisasi parameter soal meliputi jumlah pilihan ganda dan esai, tingkat kesulitan (Mudah, Sedang, Sulit, HOTS), jenjang/kelas, bahasa soal (Indonesia/Inggris), serta instruksi tambahan",
      "Tampilan pratinjau soal interaktif lengkap dengan penanda jawaban benar, kunci jawaban esai, dan fitur ekspor hasil ke format JSON"
    ],
    link: "https://soalcerdas-six.vercel.app/"
  },
  {
    title: "Aplikasi Zakat, Infaq & Qurban",
    category: "UI/UX DESIGN",
    year: "2025",
    role: "UI/UX Designer",
    image: "zakat.png",
    description: "Perancangan antarmuka dan pengalaman pengguna (UI/UX) untuk aplikasi filantropi digital yang memudahkan masyarakat dalam menunaikan Zakat, Infaq, dan Qurban. Desain difokuskan pada alur donasi yang ringkas, kejelasan informasi program, serta tampilan visual yang bersih untuk membangun kepercayaan pengguna.",
    techStack: ["Figma"],
    highlights: [
      "Perancangan alur pengguna (user flow) yang sederhana dan cepat untuk layanan utama Zakat, Infaq, dan Qurban",
      "Penyusunan hierarki visual dan tata letak transaksi yang jelas guna meminimalkan hambatan saat pengguna berdonasi",
      "Pembuatan sistem komponen UI yang konsisten beserta prototipe interaktif untuk pengujian alur aplikasi"
    ],
    link: "https://www.figma.com/design/emJtHwIS8Lobu9QYiwlleh/Untitled--Copy-?node-id=0-1&t=rOnU6RSc86XPwueA-1"
  },
];
