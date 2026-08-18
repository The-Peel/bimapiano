# 🎵 Bima Piano — Music School Web Prototype & Template

> **Disclaimer**: Proyek ini adalah sebuah **Prototype / Website Template** modern, interaktif, dan berkelas untuk institusi pendidikan musik, sekolah musik klasik & kontemporer (*Music School / Academy / Conservatory*).

---

## 🎹 Tentang Proyek

**Bima Piano (Bandung Music Academy)** adalah prototipe website sekolah musik berstandar internasional yang berlokasi di Jl. Ranggagempol No. 5, Dago — Bandung. Mengusung tagline *"Discover Your Sound. Begin Your Journey"*, website ini dirancang untuk menghadirkan pengalaman digital yang elegan, *uncluttered* (bebas dari kesan penuh sesak), dan berfokus pada konversi pendaftaran murid baru.

---

## ✨ Fitur Utama

1. **Interactive Hero & Brand Experience**:
   - Tipografi klasik editorial (*Playfair Display*) dipadu dengan *Plus Jakarta Sans*.
   - CTA instan untuk reservasi *Trial Class* dan eksplorasi resital.
   - Sorotan akreditasi kurikulum internasional (ABRSM & Trinity College London).

2. **Dokumentasi Resital & Konser (*Concerts & Recital Showcase*)**:
   - Menampilkan arsip liputan konser tahunan (*Annual Gala Recital*), konser musik kamar (*Chamber Music Series*), debut murid cilik (*Junior Debut*), dan *Masterclass*.
   - Filter kategori dinamis dan modal baca dokumentasi lengkap dengan daftar repertoar musik.

3. **Direktori Pengajar (*Faculty Directory*)**:
   - Direktori profil guru berlatar belakang konservatori musik dunia.
   - Filter instrumen (*Piano, Vocal, Guitar, Strings*) dan pencarian nama.
   - Modal drawer detail biodata, gelar kualifikasi, filosofi mengajar, dan jadwal mengajar mingguan.

4. **Matriks Jadwal & Ketersediaan Slot (*Schedule Matrix*)**:
   - Matriks jadwal mingguan (Senin s.d. Sabtu) dengan status ketersediaan (*Tersedia, Hampir Penuh, Penuh*).
   - Tombol *"Book Sesi Ini"* yang otomatis mengisi data ke form reservasi.

5. **Alur Pendaftaran Trial Class 3 Langkah (*3-Step Booking Flow*)**:
   - *Step 1*: Pemilihan Instrumen & Jenjang Usia.
   - *Step 2*: Pemilihan Hari & Slot Waktu yang Diinginkan.
   - *Step 3*: Data Kontak Siswa / Orang Tua.
   - Animasi konfeti selebrasi dan tombol pengalihan otomatis ke WhatsApp resmi dengan template pesan terformat rapi.

6. **Pusat Pengumuman & Edukasi (*News & Educational Hub*)**:
   - Pengumuman pendaftaran ujian sertifikasi internasional ABRSM/Trinity dan tips latihan instrumen efektif di rumah.

7. **Tur Studio & Integrasi Peta (*Studio Facilities & Google Maps*)**:
   - Galeri studio akustik kedap suara, *Grand Piano Rehearsal Hall*, dan *Parents Lounge*.
   - Peta interaktif Google Maps responsif di Jl. Ranggagempol No. 5 Dago Bandung.

8. **Web Audio Synthesizer Engine**:
   - Mesin audio sintetis bawaan Web Audio API untuk menghasilkan cuplikan melodi akustik instrumen (Piano, Vokal, Gitar, Biola, Viola, Cello) tanpa latensi.

---

## 🛠️ Teknologi yang Digunakan

- **Core Framework**: React 18 + Vite
- **Styling**: Tailwind CSS dengan sistem desain palet harmonis:
  - *Ebony Charcoal* (`#1A1E24`)
  - *Warm Brass / Acoustic Gold* (`#C5A880`)
  - *Ivory Porcelain* (`#FBFBF9`)
  - *Warm Oat Gray* (`#F2EFE9`)
- **Icons**: `lucide-react`
- **Micro-Interactions**: `canvas-confetti`
- **Typography**: Google Fonts (*Playfair Display* & *Plus Jakarta Sans*)
- **SEO & Structured Data**: Schema.org JSON-LD (`MusicSchool` / `LocalBusiness`)

---

## 🚀 Cara Menjalankan Aplikasi Secara Lokal

### Prasyarat:
- Node.js (v18 ke atas)
- npm

### Langkah Instalasi:

```bash
# 1. Clone repository
git clone https://github.com/The-Peel/bimapiano.git

# 2. Masuk ke direktori proyek
cd bimapiano

# 3. Install dependensi
npm install

# 4. Jalankan development server (Port 5180)
npm run dev
```

Buka peramban dan akses: **[http://localhost:5180/](http://localhost:5180/)**

### Build Produksi:

```bash
npm run build
```

---

## 📄 Struktur Berkas Proyek

```
bimapiano/
├── index.html                   # HTML entry point, Google Fonts, & Local Schema SEO
├── package.json                 # Konfigurasi dependensi proyek
├── vite.config.js               # Konfigurasi Vite & port 5180
├── tailwind.config.js           # Konfigurasi token warna, font, shadow, & animasi
├── src/
│   ├── main.jsx                 # Entry point React
│   ├── App.jsx                  # Assembler utama komponen & modal state
│   ├── index.css                # Base stylesheet & utility classes
│   ├── components/              # Komponen UI (Navbar, Hero, Recital, Faculty, Schedule, BookingModal, dll.)
│   ├── data/                    # Data statis (recitals, teachers, schedules, news, studio, testimonials)
│   └── utils/                   # Audio sampler engine & WhatsApp helper
└── README.md                    # Dokumentasi proyek
```

---

## 📝 Lisensi & Kredit

Dibuat sebagai prototipe website sekolah musik modern untuk **Bima Piano (Bandung Music Academy)**.  
Repository: [https://github.com/The-Peel/bimapiano.git](https://github.com/The-Peel/bimapiano.git)
