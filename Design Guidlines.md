# Design Guidelines — Bima Piano Website

**Estetika: Modern, Interaktif, Elegan & Bebas dari Kesan Penuh Sesak (Uncluttered)**

---

## 1\. Brand Identity & Filosofi Visual

### 1.1 Karakter & Mood Visual

- **Contemporary Classical & Sophisticated Warmth**: Menggabungkan keagungan musik klasik dengan kesederhanaan desain digital modern.  
- **Airy & Generous Whitespace**: Memprioritaskan ruang bernapas visual (*breathing room*) sehingga setiap elemen informasi (profil guru, jadwal, berita) dapat dibaca tanpa gangguan.  
- **Subtle Acoustic Resonance**: Menggunakan elemen visual yang terinspirasi dari getaran senar, tuts piano, dan gelombang suara akustik dalam bentuk garis-garis pemisah tipis dan interaksi pemutar suara yang halus.

### 1.2 Informasi Identitas Sekolah

- **Brand Name**: Bima Piano (Bandung Music Academy)  
- **Tagline**: *"Discover Your Sound. Begin Your Journey"*  
- **Location**: Jl. Ranggagempol No. 5, Dago \- Bandung  
- **Phone**: `+62 22 4238962` | **WhatsApp**: `+62 857 2131 1164`  
- **Social Media**: `@bimapiano` (Instagram)  
- **Program Instrumen**: Piano, Vocal, Guitar, Violin, Viola, Cello

---

## 2\. Sistem Warna (Color Palette System)

Sistem warna dirancang menggunakan palet harmonis yang menenangkan dengan rasio kontras tinggi yang memenuhi standar WCAG AA.

| Role | Color Name | Hex Code | HSL | Penggunaan Utama |
| :---- | :---- | :---- | :---- | :---- |
| **Primary Base** | *Ebony Charcoal* | `#1A1E24` | `216°, 16%, 12%` | Teks judul utama, navbar gelap, elemen kontras tinggi |
| **Primary Accent** | *Warm Brass / Acoustic Gold* | `#C5A880` | `35°, 38%, 64%` | Tombol CTA utama, badge aktif, hover state, accent bars |
| **Accent Hover** | *Deep Amber Brass* | `#AC8E64` | `35°, 30%, 53%` | State hover pada tombol CTA dan link aktif |
| **Canvas / Background** | *Ivory Porcelain* | `#FBFBF9` | `60°, 17%, 98%` | Latar belakang halaman utama (lebih ramah di mata dibanding \#FFFFFF murni) |
| **Card Surface** | *Pure Alabaster* | `#FFFFFF` | `0°, 0%, 100%` | Latar belakang kartu profil guru, jadwal, dan modul konten |
| **Secondary Surface** | *Warm Oat Gray* | `#F2EFE9` | `43°, 20%, 93%` | Background bagian section alternatif, container filter pill |
| **Text Primary** | *Deep Slate* | `#24292F` | `213°, 13%, 16%` | Teks paragraf utama, label formulir |
| **Text Muted** | *Smoky Quartz* | `#6E7781` | `212°, 8%, 47%` | Deskripsi pelengkap, metadata tanggal, subtitle |
| **Borders & Dividers** | *Soft Chiffon Border* | `#E6E2DA` | `40°, 18%, 88%` | Garis batas kartu (*subtle borders*), pembatas seksi |

---

## 3\. Tipografi (Typography Hierarchy)

Kombinasi font mengawinkan keanggunan *editorial serif* untuk judul dengan *clean sans-serif* untuk antarmuka pengguna dan keterbacaan data.

### 3.1 Font Families

- **Display & Headings**: `Playfair Display` (atau `Cormorant Garamond`) — Memberikan nuansa musikal berkelas pada headline dan judul section.  
- **Body, UI & Data Tables**: `Plus Jakarta Sans` (atau `Inter`) — Sangat jelas, terstruktur, dan mudah dibaca pada layar perangkat mobile.

### 3.2 Typography Scale & Styling Rules

| Elemen | Font Family | Size (Desktop) | Size (Mobile) | Weight | Line Height | Letter Spacing |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **Hero Title (H1)** | Playfair Display | 52px (3.25rem) | 36px (2.25rem) | SemiBold (600) | 1.15 | \-0.02em |
| **Section Title (H2)** | Playfair Display | 34px (2.125rem) | 26px (1.625rem) | SemiBold (600) | 1.25 | \-0.01em |
| **Card Title (H3)** | Plus Jakarta Sans | 20px (1.25rem) | 18px (1.125rem) | SemiBold (600) | 1.35 | 0 |
| **Subhead / Lead** | Plus Jakarta Sans | 18px (1.125rem) | 16px (1.0rem) | Regular (400) | 1.6 | 0 |
| **Body Text (P)** | Plus Jakarta Sans | 15px (0.9375rem) | 14px (0.875rem) | Regular (400) | 1.65 | 0 |
| **UI Pills & Buttons** | Plus Jakarta Sans | 14px (0.875rem) | 13px (0.8125rem) | Medium (500) | 1.0 | \+0.02em |
| **Micro Labels/Tags** | Plus Jakarta Sans | 12px (0.75rem) | 11px (0.6875rem) | SemiBold (600) | 1.0 | \+0.06em (Uppercase) |

---

## 4\. Sistem Spasial & Tata Letak (Spatial & Grid System)

### 4.1 8pt Grid System

- Semua padding, margin, dan dimensi komponen berpatokan pada kelipatan 8px (8, 16, 24, 32, 48, 64, 96, 128px).  
- *Mobile screen padding*: `16px` / `20px`.  
- *Desktop container max-width*: `1200px` (terpusat dengan margin otomatis).

### 4.2 Prinsip Anti-Clutter (Uncluttered Design Principles)

1. **Progressive Disclosure**: Hindari memuat seluruh biografi guru atau silabus tebal di halaman depan. Gunakan interaksi klik untuk membuka modal drawer atau accordion.  
2. **Minimalist Card Elevation**: Hindari drop shadow yang tebal. Gunakan border 1px lembut (`#E6E2DA`) dipadu dengan bayangan sangat tipis (`box-shadow: 0 2px 8px rgba(0,0,0,0.03)`).  
3. **Structured Grouping**: Pisahkan instrumen (Piano, Vocal, Guitar, Violin, Viola, Cello) ke dalam kategori yang rapi menggunakan filter tabs interaktif.

---

## 5\. Spesifikasi Komponen UI

### 5.1 Navigation Bar (Sticky & Clean)

- Logo Bima Piano di sisi kiri dengan font serif elegan.  
- Menu navigasi tengah: *Home, Programs, Faculty, Schedule, News, Contact*.  
- Sisi kanan: Tombol CTA *"Trial Class"* berwarna Brass Gold \+ Icon WhatsApp ringkas.  
- Saat di-scroll: Latar belakang berganti menjadi *glassmorphism* lembut (`backdrop-blur-md bg-white/90`).

### 5.2 Interactive Instrument Explorer (Sound Sampler Card)

- 6 kartu instrumen (Piano, Vocal, Guitar, Violin, Viola, Cello).  
- Tampilan kartu: Ikon instrumen minimalis bernuansa artistik, nama instrumen, dan tombol bulat mini *"Play Sound"*.  
- **Interaksi**:  
  - Klik tombol *"Play Sound"* memutar 3 detik melodi instrumen.  
  - Muncul animasi *wave visualizer* 4 batang vertikal berdenyut halus di samping tombol saat audio aktif.

### 5.3 Faculty & Teacher Card

- Foto pengajar rasio 4:5 dengan sudut membulat halus (`rounded-2xl` / 16px).  
- Badge spesialisasi di atas nama (misal: `PIANO SPECIALIST`).  
- Tombol aksi: *"Lihat Biodata & Video"* yang memicu kemunculan *Side Drawer* atau *Center Modal*.  
- Di dalam Modal:  
  - Latar belakang pendidikan, rekam jejak sertifikasi/kompetisi.  
  - Video cuplikan penampilan konser/resital.  
  - Kalender hari mengajar guru bersangkutan.

### 5.4 Schedule Matrix & Availability Table

- **Pills Filter Bar**: Pilihan hari (Senin, Selasa, Rabu, Kamis, Jumat, Sabtu) dan Instrumen.  
- Tampilan slot waktu dalam bentuk blok kartu bersih (contoh: `14:00 - 15:00` | `Ruang Ranggagempol 1` | Status: `Available`).  
- Tombol *"Book Sesi Ini"* yang otomatis mengisi formulir reservasi.

### 5.5 News & Recital Cards

- Gambar *cover* bersih berasio 16:9.  
- Tag kategori tipis di sudut kiri atas (misal: `Annual Recital`, `Masterclass`, `Exam Update`).  
- Judul berita dengan font serif dan cuplikan 2 baris paragraf (*line-clamp-2*).

### 5.6 Footer & Social Presence

- Informasi lengkap: Jl. Ranggagempol No.5 Dago \- Bandung, Telepon `+62 22 4238962`.  
- Tautan sosial media terintegrasi: Instagram `@bimapiano`, WhatsApp resmi, dan Google Maps Location link.

---

## 6\. Micro-Interactions & Aturan Animasi (Framer Motion Specs)

- **Hover States pada Card**:  
    
  transform: translateY(-4px);  
    
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;  
    
- **Modal Pop-in**:  
  - Initial: `{ opacity: 0, scale: 0.96 }`  
  - Animate: `{ opacity: 1, scale: 1 }`  
  - Transition: `{ duration: 0.2, ease: "easeOut" }`  
- **Audio Waveform Animation**:  
  - Gerakan skala vertikal acak (`scaleY: [0.3, 1, 0.4, 0.8]`) berulang secara smooth hanya selama file audio aktif berbunyi.

---

## 7\. Standar Aksesibilitas (A11y)

- Seluruh elemen interaktif memiliki area sentuh minimal `44px × 44px` pada perangkat mobile.  
- Semua tombol audio memiliki `aria-label="Play sound preview for Piano"`.  
- Indikator fokus (*focus ring*) yang jelas untuk navigasi keyboard (`outline: 2px solid #C5A880; outline-offset: 2px`).

