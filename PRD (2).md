# Product Requirements Document (PRD) — Bima Piano Website

## 1\. Executive Summary & Vision

### 1.1 Overview

**Bima Piano** (Bandung Music Academy) adalah institusi pendidikan musik terkemuka yang berlokasi di Jl. Ranggagempol No.5, Dago \- Bandung. Mengusung tagline *"Discover Your Sound. Begin Your Journey"*, Bima Piano menyediakan pelatihan musik komprehensif untuk instrumen Piano, Vocal, Guitar, Violin, Viola, dan Cello.

Website baru Bima Piano dirancang untuk menjadi platform digital modern, interaktif, dan *uncluttered* yang berfokus pada:

1. **Engagement & Brand Experience**: Menampilkan identitas sekolah musik klasik & kontemporer berkelas dengan interaksi visual dan audio yang halus.  
2. **Katalog Informasi Terstruktur**: Menyediakan direktori profil guru (*faculty*), jadwal ajar (*teaching schedule*), kurikulum instrumen, dan pusat berita resital/kegiatan.  
3. **Konversi Pendaftaran Efektif**: Mempermudah calon murid/orang tua dalam menjadwalkan sesi *trial class* atau konsultasi via integrasi WhatsApp dan formulir instan.

### 1.2 Informasi Entitas & Kontak

- **Nama Lembaga**: Bima Piano (Bandung Music Academy)  
- **Tagline**: *"Discover Your Sound. Begin Your Journey"*  
- **Alamat**: Jl. Ranggagempol No. 5, Dago / Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115  
- **Telepon**: `+62 22 4238962`  
- **WhatsApp**: `+62 857 2131 1164`  
- **Instagram**: `@bimapiano`  
- **Instrumen yang Ditawarkan**: Piano, Vocal, Guitar, Violin, Viola, Cello

---

## 2\. Target Persona & User Stories

### 2.1 User Personas

1. **Persona A: Orang Tua Calon Siswa (Ibu Rina, 38 tahun)**  
   - *Goal*: Mencari kursus musik berkualitas untuk anak (Piano/Violin), ingin melihat kredibilitas guru, suasana studio di Dago, dan jadwal yang fleksibel di akhir pekan.  
   - *Pain Point*: Situs web kompetitor sering kali penuh sesak (cluttered), tidak mencantumkan profil guru dengan jelas, dan alur pendaftaran membingungkan.  
2. **Persona B: Dewasa / Hobiis / Mahasiswa (Andi, 24 tahun)**  
   - *Goal*: Belajar Vokal atau Gitar akustik setelah jam kuliah/kerja, ingin tahu kurikulum dan ingin langsung berkonsultasi via WhatsApp.  
   - *Pain Point*: Jadwal ajar tidak transparan dan proses booking konsultasi lama.  
3. **Persona C: Murid Aktif & Orang Tua Murid**  
   - *Goal*: Mengetahui jadwal resital tahunan, pengumuman masterclass, libur akademik, dan update kegiatan sekolah.  
4. **Persona D: Guru / Faculty Member**  
   - *Goal*: Memiliki halaman profil profesional yang menampilkan latar belakang akademis, rekaman karya/penampilan, dan spesialisasi teknik.  
5. **Persona E: Admin & Manajemen Sekolah**  
   - *Goal*: Mengelola konten berita, kalender resital, profil guru baru, serta memantau data prospek *lead* pendaftar secara terpusat.

---

## 3\. Fitur Utama & Kebutuhan Fungsional

### 3.1 Modul Homepage & Engagement (Landing Page)

- **Interactive Hero Section**:  
  - Headline kuat: *"Discover Your Sound. Begin Your Journey"*.  
  - Sub-headline pengantar estetika Bima Piano di Dago Bandung.  
  - Dua tombol CTA utama: *"Jadwalkan Trial Class"* (Scroll ke form/direct WA) & *"Jelajahi Instrumen"*.  
- **Interactive Instrument Explorer (Sound Sampler)**:  
  - Grid interaktif 6 instrumen: Piano, Vocal, Guitar, Violin, Viola, Cello.  
  - *Micro-interaction*: Hover/Click memainkan cuplikan nada/melodi akustik pendek (3-5 detik) disertai visual gelombang suara halus (*sound wave visualizer*).  
  - Ringkasan singkat karakter masing-masing instrumen & usia minimal mulai belajar.  
- **Teacher Highlight & Testimonial Carousel**:  
  - Sorotan 3-4 profil guru senior dengan foto beresolusi tinggi.  
  - Testimoni orang tua murid dan alumni resital.  
- **Direct Instagram Feed / Gallery Preview**:  
  - Integrasi grid visual feed Instagram `@bimapiano` untuk menampilkan dinamika kelas harian dan atmosfer studio.

### 3.2 Modul Profil Guru (Faculty Directory)

- **Filter & Search Bar**:  
  - Filter instrumen (*pill buttons*: All, Piano, Vocal, Guitar, Strings \- Violin/Viola/Cello).  
  - Search by Name.  
- **Teacher Card**:  
  - Foto profesional guru, nama lengkap, gelar/kualifikasi (misal: *Summa Cum Laude*, alumni konservatori ternama).  
  - Spesialisasi instrumen dan genre (Classical, Contemporary, Jazz Fundamentals).  
  - Tombol *"Lihat Profil & Karya"*.  
- **Teacher Profile Modal / Dedicated Page**:  
  - Biografi lengkap, rekam jejak pengajaran, dan prestasi kompetisi.  
  - Video/Audio Player terintegrasi (menampilkan cuplikan penampilan / konser musik kamar).  
  - Jadwal ketersediaan mengajar mingguan guru bersangkutan.  
  - CTA *"Pilih Guru & Jadwalkan Sesi"*.

### 3.3 Modul Jadwal Ajar & Ketersediaan (Class Schedule & Booking)

- **Interactive Schedule Matrix**:  
  - Tampilan jadwal mingguan (Senin s.d. Sabtu) yang dapat difilter berdasarkan instrumen dan nama guru.  
  - Status ketersediaan slot: *Tersedia*, *Hampir Penuh*, *Penuh*.  
- **Trial Class / Consultation Booking Flow**:  
  - Formulir ringkas 3 langkah:  
    1. Pilih Instrumen & Jenjang (Anak / Remaja / Dewasa / Persiapan Ujian Musik).  
    2. Pilih Hari & Slot Waktu yang Diinginkan.  
    3. Masukkan Data Kontak (Nama, No. WhatsApp, Catatan Pengalaman Musik Sebelumnya).  
  - Konfirmasi instan \+ pengalihan otomatis ke WhatsApp Bima Piano (`+6285721311164`) dengan template pesan otomatis.

### 3.4 Modul Berita & Kegiatan (News, Masterclasses & Recital Hub)

- **Kategori Konten**:  
  - *School News & Announcements* (Ujian ABRSM/Trinity, kalender akademik).  
  - *Concerts & Recitals* (Dokumentasi dan jadwal resital murid di auditorium).  
  - *Masterclasses & Workshops* (Kunjungan musisi tamu dan pelatihan khusus).  
  - *Educational Articles* (Tips latihan mandiri di rumah, perawatan instrumen).  
- **Format Tampilan**:  
  - Kartu artikel bersih (*clean editorial layout*) dengan tanggal publikasi, estimasi waktu baca (*read time*), dan tag kategori.  
  - Fitur share ke WhatsApp, Instagram Story, dan media sosial.

### 3.5 Modul Kontak & Studio Tour

- Alamat interaktif: Jl. Ranggagempol No.5, Dago \- Bandung dengan Google Maps Embed responsif.  
- Direct contact links: Telepon kantor `+62224238962`, WhatsApp resmi, dan Instagram `@bimapiano`.  
- Informasi jam operasional studio & fasilitas ruang latihan kedap suara (*acoustic studios* & *grand piano room*).

---

## 4\. Kebutuhan Non-Fungsional (NFR)

1. **Performa & Web Vitals**:  
   - Largest Contentful Paint (LCP) \< 2.0s pada koneksi 4G mobile.  
   - First Input Delay (FID) / INP \< 100ms.  
   - Cumulative Layout Shift (CLS) \< 0.05.  
2. **Desain Mobile-First & Responsif**:  
   - Optimal pada resolusi mobile (375px \- 430px), tablet (768px \- 1024px), dan desktop (1280px+).  
3. **Aksesibilitas (WCAG 2.1 Level AA)**:  
   - Rasio kontras teks minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar.  
   - Navigasi keyboard penuh dan aria-labels pada pemutar audio dan filter interaktif.  
4. **SEO & Local Schema Bandung**:  
   - Implementasi Schema.org bertipe `MusicSchool`, `LocalBusiness`, dan `EducationalOrganization`.  
   - Geo-coordinates Bandung Wetan (Dago area) dan meta-tag Open Graph untuk media sosial.  
5. **Keamanan & Privasi**:  
   - Enkripsi SSL/TLS wajib (HTTPS).  
   - Sanitasi input form pendaftaran untuk mencegah XSS/SQL Injection.

---

## 5\. Arsitektur Teknis & Data Model

### 5.1 Technology Stack Rekomendasi

- **Frontend Framework**: Next.js 14+ (App Router) / Astro (Content-focused)  
- **Styling**: Tailwind CSS \+ shadcn/ui components  
- **Motion & Audio**: Framer Motion (Transisi UI) \+ Howler.js (Audio sampler ringan)  
- **CMS / Database**: Sanity.io / Strapi / Supabase (Headless CMS untuk admin Bima Piano)  
- **Deployment**: Vercel / Cloudflare Pages

### 5.2 Skema Data Inti (Entity Relationship Model)

model Teacher {

  id          String     @id @default(cuid())

  name        String

  instruments String\[\]   // e.g. \["Piano", "Cello"\]

  bio         String     @db.Text

  education   String

  photoUrl    String

  audioSample String?

  videoUrl    String?

  schedules   Schedule\[\]

  createdAt   DateTime   @default(now())

}

model Schedule {

  id          String   @id @default(cuid())

  teacherId   String

  teacher     Teacher  @relation(fields: \[teacherId\], references: \[id\])

  instrument  String

  dayOfWeek   String   // "Monday" .. "Saturday"

  startTime   String   // "14:00"

  endTime     String   // "15:00"

  isAvailable Boolean  @default(true)

}

model Article {

  id          String   @id @default(cuid())

  title       String

  slug        String   @unique

  category    String   // "Recital", "News", "Masterclass"

  content     String   @db.Text

  coverImage  String

  publishedAt DateTime @default(now())

}

model LeadSubmission {

  id           String   @id @default(cuid())

  studentName  String

  parentName   String?

  phoneWA      String

  instrument   String

  preferredDay String

  status       String   @default("NEW") // NEW, CONTACTED, REGISTERED

  createdAt    DateTime @default(now())

}

---

## 6\. Metrik Keberhasilan (KPIs)

- **Conversion Rate (Lead to WhatsApp)**: Minimal 4.5% dari total kunjungan unik bulanan.  
- **Engagement Time**: Rata-rata waktu interaksi di situs \> 2 menit per sesi.  
- **Bounce Rate**: Menurun di bawah 40%.  
- **Teacher Profile Engagement**: Rasio klik profil pengajar \> 35% dari pengunjung modul program.

