Simpan dokumen di bawah ini sebagai `PRD.md` di root proyek, lalu instruksikan agent AI untuk membaca dan mengeksekusi seluruh spesifikasi di dalamnya secara bertahap hingga `npm run build` lulus tanpa error.

---

# PRD — Personal Brand Hub: Afifah Ayu (`PRD.md`)

## 1. Agent Execution Mandate & Hard Constraints

Dokumen ini adalah spesifikasi tunggal (_Single Source of Truth_) untuk membangun website personal **Afifah Ayu** dari nol hingga siap produksi (_production-ready_). Human developer hanya akan melakukan _final checking_, penggantian file aset mentah (foto asli & file audio render), dan _deployment_.

**Aturan Wajib untuk AI Coding Agent:**

- **Zero Lorem Ipsum & Zero Fake Testimonials:** Gunakan hanya data riil yang tertulis di dokumen ini. Jangan mengarang testimoni, angka statistik palsu, atau riwayat kerja fiktif.
- **Modular Data-First Architecture:** Seluruh teks bilingual (`en`/`id`), daftar pengalaman, tautan, dan konfigurasi aset wajib dipisahkan ke direktori `src/data/` agar mudah diperbarui tanpa menyentuh JSX komponen.
- **Anti-Generic Aesthetic:** Dilarang menggunakan tampilan default Linktree, warna neon/biru korporat generik, atau _box-shadow_ tebal. Wajib mematuhi sistem desain **Soft Editorial Chic** pada Bagian 3.
- **Asset Drop-In Ready:** Untuk aset yang belum diserahkan (foto resolusi tinggi, file audio MP3, PDF CV, nomor WhatsApp final), sediakan konstanta terpusat di `src/data/assets.ts` + _graceful fallback UI_ agar aplikasi tetap terlihat rapi dan bebas _broken image_ atau _console error_ saat pertama kali dijalankan.
- **Strict Build Verification:** Pekerjaan baru dianggap selesai jika `npx tsc --noEmit`, `npm run lint`, dan `npm run build` berjalan sukses dengan 0 error.

---

## 2. Tech Stack & Project Structure

### Stack Wajib

- **Framework:** Next.js (App Router) + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS (CSS variables untuk design tokens)
- **Typography:** `next/font/google` (`Cormorant_Garamond` & `Plus_Jakarta_Sans`)
- **Icons:** `lucide-react` (stroke width `1.5` untuk nuansa editorial tipis)
- **Motion:** `framer-motion` (ringan, wajib menghormati `useReducedMotion`)
- **Audio:** Native HTML5 `Audio` API via custom hook (dilarang menginstal library pemutar audio berat)

### Struktur Direktori Target

```text
/
├── public/
│   ├── audio/
│   │   └── README.md             # Instruksi drop file: voice-intro.mp3
│   ├── images/
│   │   ├── hero-portrait.webp    # Placeholder SVG/gradient jika belum ada
│   │   └── gallery/              # Folder aset foto dokumentasi
│   └── og-image.png              # 1200x630 OpenGraph preview
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Font setup, metadata SEO & OpenGraph
│   │   ├── page.tsx              # Komposisi seluruh section single-page
│   │   └── globals.css           # Design tokens (:root) & utility classes
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx      # Termasuk inline Voice Intro Button
│   │   ├── VoiceButton.tsx       # Komponen pemutar audio mini reusable
│   │   ├── ServicesSection.tsx
│   │   ├── JourneySection.tsx    # Tabbed Timeline (3 tabs)
│   │   ├── GallerySection.tsx    # Filterable grid + lightbox ringan
│   │   ├── TestimonialsSection.tsx # Conditional via feature flag
│   │   ├── LinksAndKitSection.tsx  # Bento Grid: Social Links + EO Media Kit
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── Toast.tsx             # Notifikasi copy-to-clipboard / audio status
│   ├── context/
│   │   └── LanguageContext.tsx   # State EN/ID + localStorage persistence
│   ├── hooks/
│   │   └── useVoicePlayer.ts     # Logic HTML5 Audio, progress, error fallback
│   ├── data/
│   │   ├── profile.ts            # Identity, feature flags, links, voice config
│   │   ├── journey.ts            # Data Experience, MC/Volunteering, Education, Certs
│   │   ├── gallery.ts            # Data item galeri & kategori filter
│   │   └── i18n.ts               # Kamus teks UI lengkap (en & id)
│   └── types/
│       └── profile.ts            # Seluruh TypeScript interfaces

```

---

## 3. Design System & Visual Tokens (`Soft Editorial Chic`)

Estetika: majalah editorial modern yang hangat, feminin dewasa, dan kredibel—selaras dengan kombinasi blazer krem, putih, dan hijab _dusty mauve_ milik klien.

### Color Tokens (`globals.css`)

```css
:root {
  --bg-primary: #faf7f2; /* Ivory Warm White — latar utama */
  --bg-surface: #efe8df; /* Warm Sand — kartu, bento tiles, media kit */
  --bg-surface-alt: #f5f0e9; /* Soft Linen — selang-seling section */
  --text-primary: #2b2623; /* Deep Espresso — heading & body utama */
  --text-secondary: #6b605a; /* Warm Taupe — deskripsi, label, caption */
  --accent-primary: #9e6f72; /* Dusty Mauve — CTA utama, active tab, audio bar */
  --accent-hover: #825659; /* Deep Mauve — hover CTA */
  --accent-secondary: #7b8c7d; /* Muted Sage — status available & tag edukasi */
  --border-subtle: #dfd6ca; /* Hairline Sand — border 1px & garis timeline */
}
```

### Typography Scale

- **Display/Headings:** `Cormorant Garamond` (`weight: 500, 600`, style `normal` & `italic`).
- **Body/UI:** `Plus Jakarta Sans` (`weight: 400, 500, 600`).

| Elemen           | Desktop            | Mobile               | Line Height | Tracking  | Catatan                            |
| ---------------- | ------------------ | -------------------- | ----------- | --------- | ---------------------------------- |
| **H1 (Hero)**    | `3.5rem` (`56px`)  | `2.375rem` (`38px`)  | `1.08`      | `-0.02em` | Kata kunci terakhir pakai _italic_ |
| **H2 (Section)** | `2.25rem` (`36px`) | `1.75rem` (`28px`)   | `1.18`      | `-0.01em` | `Cormorant Garamond`               |
| **H3 (Card)**    | `1.25rem` (`20px`) | `1.125rem` (`18px`)  | `1.35`      | `-0.01em` | `Plus Jakarta Sans` SemiBold       |
| **Body**         | `1rem` (`16px`)    | `0.9375rem` (`15px`) | `1.65`      | `0`       | Max width paragraf `62ch`          |
| **Eyebrow**      | `0.75rem` (`12px`) | `0.6875rem` (`11px`) | `1.2`       | `+0.14em` | Uppercase, `--accent-primary`      |

### Layout, Shape & Interaction Rules

- **Container:** `max-w-[1040px] mx-auto px-5 md:px-10`.
- **Section Rhythm:** `py-16 md:py-24` (mobile-first, lega tanpa terasa kosong).
- **Arch Hero Frame:** Foto utama Hero wajib memakai `rounded-t-full rounded-b-2xl` (_arch shape_) dengan border tipis `1px solid var(--border-subtle)` dan rasio `aspect-[4/5]`.
- **Cards & Buttons:** Kartu `rounded-2xl` (`16px`) + `border border-[var(--border-subtle)]`; tombol & tab _pill_ `rounded-full` dengan tinggi minimal `44px` (_thumb-friendly_).
- **States:**
- Hover desktop: `hover:-translate-y-0.5 transition-all duration-200`.
- Active/Tap: `active:scale-[0.98]`.
- Focus: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]`.

- **Motion:** Scroll reveal halus (`opacity: 0, y: 16` → `opacity: 1, y: 0`, durasi `0.5s`, ease `[0.22, 1, 0.36, 1]`, `viewport={{ once: true, amount: 0.2 }}`). Nonaktifkan otomatis jika `prefers-reduced-motion` aktif.

---

## 4. Page Architecture & Section-by-Section Spec

Urutan render di `src/app/page.tsx` (**tanpa** section `#voice` terpisah — pemutar suara terintegrasi langsung ke `#about`):

### 0. `Navbar.tsx` (Sticky Header)

- `sticky top-0 z-50 backdrop-blur-md bg-[var(--bg-primary)]/85 border-b border-[var(--border-subtle)]/70`.
- **Kiri:** Brand wordmark `Afifah Ayu.` (`Cormorant Garamond`, `text-2xl font-semibold`, link ke `#home`).
- **Tengah (Desktop `md:flex hidden`):** `About` (`#about`), `Services` (`#services`), `Journey` (`#journey`), `Gallery` (`#gallery`), `Links` (`#links`).
- **Kanan:** Toggle bahasa pill ringkas (`EN | ID`) + tombol kecil `Book` (scroll ke `#contact`).

### 1. `HeroSection.tsx` (`#home`)

- **Layout:** Mobile 1 kolom (Foto _Arch_ ukuran kompak di atas atau teks dulu lalu foto—prioritaskan agar di viewport `390x844px`, Nama, Headline, dan tombol CTA langsung terlihat _above the fold_); Desktop 2 kolom asimetris (`grid-cols-1 md:grid-cols-12`, teks `col-span-7`, foto _Arch_ `col-span-5`).
- **Elemen:**
- **Status Pill:** Dot bulat `8px` warna `--accent-secondary` (animasi _pulse_ lembut) + `Open for MC, Hosting & Teaching Collaborations` (ID: `Terbuka untuk Kolaborasi MC, Hosting & Pengajaran`).
- **H1:** `Educate, Communicate, and` _`Captivate.`_
- **Subheadline (EN):** `I'm Afifah Ayu — an EFL Teacher, MC, Event Host, and Broadcasting Enthusiast based in Surakarta, dedicated to building bridges through language and voice.`

- **Subheadline (ID):** `Saya Afifah Ayu — Pengajar Bahasa Inggris (EFL), MC, Event Host, dan pegiat penyiaran di Surakarta yang membangun jembatan komunikasi lewat bahasa dan suara.`
- **CTA Group:**
- Primary (`bg-[var(--accent-primary)] text-white`): `Book for Event / Speaking` (scroll ke `#contact`).
- Secondary (`border border-[var(--border-subtle)] bg-transparent`): `Explore My Links` (scroll ke `#links`).

- **Micro-Trust Bar:** 3–4 item ikon kecil + teks ringkas: `4+ Years Teaching` · `Surakarta & Central Java` · `MC & Community Leader` · `On-site & Virtual`.

### 2. `AboutSection.tsx` (`#about`) + Embedded `VoiceButton.tsx`

- **Latar:** `bg-[var(--bg-surface-alt)]`.
- **Layout:** Editorial 2 kolom di desktop (`col-span-4` untuk Eyebrow + H2 + **Voice Intro Button**, `col-span-8` untuk paragraf narasi + highlight pill tags); 1 kolom rapi di mobile.
- **Eyebrow:** `ABOUT ME` / `TENTANG SAYA`.
- **Heading (H2):** `"Communication is the bridge between people."`

- **Paragraf Narasi (EN):**

1. `Rooted in English Language Education, I have spent my journey exploring how words inform, connect, and inspire. Actively engaged in the educational world—from formal classrooms and inclusive private tutoring to community schools—I work alongside diverse learners to shape how language is taught and experienced.`
2. `Beyond the classroom, I bring that same energy behind the microphone—whether as a radio announcer, MC, or event host—driven by the power of voice to hold a room and leave a lasting impression.`

- **Paragraf Narasi (ID):**

1. `Berangkat dari bidang Pendidikan Bahasa Inggris, saya mendedikasikan perjalanan saya untuk mengeksplorasi bagaimana kata-kata dapat mengedukasi, menghubungkan, dan menginspirasi. Aktif di dunia pendidikan—mulai dari kelas sekolah formal, les privat inklusif, hingga sekolah komunitas—saya mendampingi beragam peserta didik dalam memahami dan menggunakan bahasa.`
2. `Di luar ruang kelas, saya membawa energi yang sama di balik mikrofon—baik sebagai penyiar radio, MC, maupun event host—didorong oleh kekuatan suara untuk membangun interaksi dan meninggalkan kesan mendalam.`

- **Highlight Pills:** `English Language Education` · `Public Speaking & Hosting` · `Inclusive & Community Teaching`.

#### Spesifikasi Khusus: Embedded `VoiceButton.tsx` (Di Dalam `#about`)

Human developer akan merender dan menaruh file audio secara mandiri nanti di `public/audio/voice-intro.mp3`. Agent wajib membangun komponen tombol audio yang bersih dan siap pakai (_drop-in ready_):

- **Posisi:** Diletakkan strategis tepat di bawah subjudul/paragraf `#about` sebagai _inline interactive pill/card_ (`bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-full px-4 py-2.5 inline-flex items-center gap-3`).
- **Visual & States:**
- **Idle:** Ikon bulat `Play` (`bg-[var(--accent-primary)] text-white w-9 h-9 rounded-full`) + label `Hear My Voice` (ID: `Dengar Suara Saya`) + sublabel durasi otomatis saat metadata termuat (fallback teks: `Voice Intro`).
- **Playing:** Ikon berubah menjadi `Pause` + animasi 4 batang _equalizer_ minimalis (`--accent-primary`) + tampilan waktu berjalan (`0:06 / 0:20`) + _progress bar_ tipis di tepi bawah tombol.
- **Ended:** Otomatis reset ke `Idle` (`currentTime = 0`).
- **Missing File / Load Error Fallback:** Jika file `/audio/voice-intro.mp3` belum ditaruh di folder `public/audio/`, klik tombol tidak boleh memicu error uncaught; tampilkan _Toast_ halus `"Voice sample is being prepared"` (ID: `"Sampel suara sedang disiapkan"`).

- **Kontrol Konfigurasi:** Dikendalikan dari `profile.voiceIntro.enabled` (`true` by default agar tombol langsung tampil di `#about` dan siap diuji setelah file MP3 ditaruh).

### 3. `ServicesSection.tsx` (`#services`)

- **Layout:** 3 kartu sejajar (`grid-cols-1 md:grid-cols-3 gap-6`), latar kartu `bg-[var(--bg-surface)]`.
- **Kartu 1 — MC & Event Hosting:** Ikon `Mic2` · Tag `Formal & Semi-Formal` · Deskripsi memandu seminar, _talkshow_, pengabdian masyarakat, _bonding event_, hingga webinar secara terstruktur dan hangat (ID & EN).
- **Kartu 2 — Broadcasting & Voice:** Ikon `Radio` · Tag `On-Air & Audio` · Deskripsi penyiar radio, _podcast host_, moderator diskusi, serta pengisi suara (_voice over_) untuk konten edukasi maupun profil institusi.
- **Kartu 3 — English Education & Inclusive Tutoring:** Ikon `BookOpen` · Tag `Teaching, Private & Inclusive` · Deskripsi pengajaran bahasa Inggris komunikatif untuk sekolah dan komunitas, les privat fleksibel (_hybrid/on-site_), serta pendampingan belajar inklusif (termasuk anak dengan _Down Syndrome_).

### 4. `JourneySection.tsx` (`#journey`)

- **Konsep:** _Tabbed Timeline_ agar halaman tetap ringkas di mobile.
- **Tab Controls (`role="tablist"`):** 3 _pill buttons_ dengan dukungan _horizontal scroll_ mulus di layar sempit (`overflow-x-auto no-scrollbar`):

1. `Teaching & Experience` _(default aktif)_
2. `MC & Leadership`
3. `Education & Certifications`

- **Desain Item Timeline:** Border vertikal kiri `border-l border-[var(--border-subtle)] pl-6 relative`, titik bulat `w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)] -left-[5.5px] top-1.5`.
- Baris atas: Periode (`text-xs uppercase tracking-wider text-[var(--accent-primary)]`) + badge mode kerja (`On-site` / `Hybrid`).
- Judul peran (`H3`) + Nama instansi (`text-sm font-medium text-[var(--text-secondary)]`).
- Deskripsi ringkas 1–2 baris + _skill chips_ kecil.

- **Footer Section:** Tautan halus `"View full profile on LinkedIn ↗"` menuju `profile.links.linkedin`.

### 5. `GallerySection.tsx` (`#gallery`)

- **Filter Tabs:** `All` | `Hosting & Broadcast` | `Education & Community`.
- **Grid:** `grid-cols-2 md:grid-cols-3 gap-4`, rasio gambar seragam `aspect-[4/5]` atau `aspect-[4/3]`, `rounded-2xl overflow-hidden`.
- **Fallback Visual:** Sebelum foto asli dimasukkan oleh human developer, render kartu placeholder editorial yang estetik (`bg-[var(--bg-surface)]` + pola halus + label judul kegiatan & rasio saran) bukan kotak gambar pecah.
- **Overlay / Caption:** Menampilkan judul kegiatan, peran (_role_), dan tahun. Klik kartu membuka _lightweight preview modal_ (tombol `X` besar, klik _backdrop_ atau `Esc` untuk tutup).

### 6. `TestimonialsSection.tsx` (`#testimonials`) — _[Feature Flag: `false`]_

- Tetap bangun komponennya secara bersih (`horizontal scroll snap` di mobile, 3 kolom di desktop, kutipan serif besar), namun bungkus dengan `if (!profile.features.showTestimonials || testimonials.length === 0) return null;`.

### 7. `LinksAndKitSection.tsx` (`#links`)

Menggantikan fungsi Linktree dengan tata letak **Bento Grid** (`grid-cols-1 md:grid-cols-12 gap-6`):

- **Kolom Kiri (`md:col-span-7`) — Social & Quick Links:**
- Daftar kartu tautan setinggi minimal `56px` dengan ikon kiri, judul + subteks singkat, dan panah kanan (`ArrowUpRight`):

1. LinkedIn — _Professional Network, Full Experience & Certifications_
2. Instagram — _Daily Stories, Events & Speaking Clips_
3. TikTok / YouTube _(render kondisional hanya jika URL terisi)_
4. Download CV / Portfolio PDF _(render kondisional atau arahkan ke inquiry jika PDF belum diunggah)_

- **Kolom Kanan (`md:col-span-5`) — Event Organizer Toolkit (Mini Media Kit):**
- Kartu `bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-subtle)]`.
- **Short Speaker Bio (50 kata):** Menggunakan nama lengkap **Afifah Ayu Izzah Az-Zahra**, dilengkapi tombol `Copy Bio` (1 klik → salin ke clipboard → muncul _Toast_).

- **Press Photos:** Tombol `Download Press Photos` (tautan ke Google Drive publik; jika belum diisi, tampilkan disabled tooltip/request via WhatsApp).
- **Rate Card / Media Kit:** Tombol `Request Media Kit` (membuka WhatsApp _pre-filled_ khusus permintaan _rate card_).

### 8. `ContactSection.tsx` (`#contact`)

- **Heading (H2):** _"Looking for someone to educate, communicate, and captivate?"_

- **Subteks:** _"Let's discuss your upcoming event, broadcast collaboration, or educational program."_
- **2 Action Cards sejajar:**

1. **Direct WhatsApp:** Membuka `[https://wa.me/](https://wa.me/){whatsappNumber}?text={encodedMessage}` dengan pesan otomatis bilingual.
2. **Email Inquiry:** Menampilkan `affhayuia@gmail.com` dengan 2 tombol kecil: `Send Email` (`mailto:`) dan `Copy Email` (memicu _Toast_).

- **Footer Note:** `Based in Surakarta, Central Java — available for on-site events across Solo Raya / Central Java & virtual sessions nationwide.`

### 9. `Footer.tsx`

- Border atas tipis, `© {currentYear} Afifah Ayu`, ikon sosmed ringkas, dan tombol `Back to top ↑` (_smooth scroll_).

---

## 5. Data Schema & Production Seed Data

Agent wajib mengisi file `src/data/` menggunakan seluruh data riil yang sudah dibersihkan dari typo berikut ini:

### TypeScript Interfaces (`src/types/profile.ts`)

```ts
export type Lang = "en" | "id";

export interface BilingualText {
  en: string;
  id: string;
}

export interface JourneyItem {
  id: string;
  role: BilingualText;
  organization: string;
  period: string;
  location?: string;
  workMode?: "On-site" | "Hybrid" | "Remote";
  summary: BilingualText;
  skills?: string[];
  category?: "Leadership" | "MC" | "Education" | "Certification";
}

export interface GalleryItem {
  id: string;
  title: BilingualText;
  role: BilingualText;
  year: string;
  category: "hosting" | "education";
  imageSrc: string; // e.g., "/images/gallery/smpn18.webp"
}
```

### Seed Data Riil (Wajib Dimasukkan ke `src/data/profile.ts` & `src/data/journey.ts`)

- **Identity:**
- `displayName`: `"Afifah Ayu"`
- `fullName`: `"Afifah Ayu Izzah Az-Zahra"`
- `email`: `"affhayuia@gmail.com"`
- `location`: `"Surakarta, Central Java, Indonesia"`
- `whatsappNumber`: `"6280000000000"` _(beri komentar `// TODO_DEPLOY: Ganti dengan nomor WA aktif`)_
- `linkedinUrl`: `"[https://linkedin.com](https://linkedin.com)"` _(beri komentar `// TODO_DEPLOY: Ganti URL LinkedIn asli`)_
- `instagramUrl`: `"[https://instagram.com](https://instagram.com)"` _(beri komentar `// TODO_DEPLOY: Ganti URL Instagram asli`)_
- `pressPhotosUrl`: `""` _(opsional Google Drive)_
- `cvPdfUrl`: `""` _(opsional `/docs/cv-afifah-ayu.pdf`)_
- `voiceIntro`: `{ enabled: true, src: "/audio/voice-intro.mp3" }`
- `features`: `{ showTestimonials: false }`

- **Short Speaker Bio (50 kata, untuk fitur 1-Click Copy di Media Kit):**
- **EN:** `Afifah Ayu Izzah Az-Zahra is an English Language Education practitioner, EFL teacher, MC, and event host based in Surakarta. With over 4 years of teaching experience—including inclusive education and community leadership—alongside her passion for broadcasting and public speaking, she brings warmth, clarity, and engaging presence to classrooms and stages.`
- **ID:** `Afifah Ayu Izzah Az-Zahra adalah pengajar bahasa Inggris (EFL), MC, dan event host asal Surakarta. Berbekal lebih dari 4 tahun pengalaman mengajar—termasuk pendidikan inklusif dan kepemimpinan komunitas—serta ketertarikan kuat di dunia penyiaran, ia menghadirkan pembawaan yang hangat, komunikatif, dan berkesan di ruang kelas maupun panggung acara.`

- **Tab 1 — `experience` (5 item):**

1. **English Teacher (Internship)** · `SMPN 18 Surakarta (via Universitas Slamet Riyadi Surakarta)` · `Sep 2026 – Oct 2026` · `On-site` · Summary: Pelaksanaan praktik mengajar bahasa Inggris di kelas dan sesi _worksheet_ interaktif. · Skills: `["English Teaching", "Worksheet Facilitation"]`
2. **Freelance Teacher** · `Anak Cerdas Mandiri` · `Jan 2026 – Apr 2026` · `On-site` · `Surakarta (SD–SMP)` · Summary: Pengajaran fleksibel _on-demand_ langsung ke siswa; mencakup manajemen waktu belajar serta pendampingan belajar inklusif termasuk anak dengan _Down Syndrome_. · Skills: `["Time Management", "Inclusive Education", "Down Syndrome Support"]`
3. **Private Tutor** · `Independent / Private Practice` · `Feb 2022 – Jan 2026 (4 yrs)` · `Hybrid` · `Surakarta` · Summary: Menangani 8–12 siswa secara rutin (1–2 sesi/minggu) dengan pendekatan personal untuk anak dan komunikasi aktif bersama orang tua. · Skills: `["Child Engagement", "Parent-Child Communication", "Personalized Learning"]`
4. **English Teaching Intern** · `SMPN 7 Surakarta (via Universitas Slamet Riyadi Surakarta)` · `Sep 2025 – Nov 2025` · `On-site` · Summary: Menyelenggarakan pembelajaran bahasa Inggris, manajemen kelas, dan pengajaran ESL (_Teaching English as a Second Language_). · Skills: `["Classroom Management", "Teaching ESL"]`
5. **Volunteer Teacher** · `Komunitas Sekolah Angsana` · `Jan 2023 – Jun 2025 (2 yrs 6 mos)` · `On-site` · `Bulu, Central Java` · Summary: Mengajar rutin setiap hari Sabtu untuk anak-anak komunitas serta berperan dalam manajemen tim pengajar. · Skills: `["Team Management", "Community Education"]`

- **Tab 2 — `leadershipAndMc` (3 item):**

1. **Vice Chair 2 (External Affairs)** · `Komunitas Sekolah Angsana` · `Jan 2023 – Jan 2025 (2 yrs 1 mo)` · Category: `Leadership` · Summary: Memimpin koordinasi eksternal dan pengelolaan program komunitas berbasis pendidikan (termasuk inisiatif _"Bersama Wujudkan Karsa"_).
2. **Master of Ceremony (Associate)** · `HIMARIS (English Education Student Association)` · `Dec 2024` · Category: `MC` · Summary: Bertugas sebagai Master of Ceremony dalam agenda Pengabdian Masyarakat.
3. **Master of Ceremony** · `HIMARIS (English Education Student Association)` · `Nov 2024` · Category: `MC` · Summary: Memandu acara _bonding_ dan perkenalan anggota (_get to know each other event_).

- **Tab 3 — `education` (2 item) & `certifications` (2 item):**
- **Education:**

1. `Universitas Slamet Riyadi Surakarta (UNISRI)` · `English Education Department` · `2023 – Present`
2. `SMAN 1 Sukoharjo` · `Social Studies` · `Jan 2019 – Jul 2022` · Activities: `Dewan Ambalan, Persamasa (Journalism)` · Skills: `["Team Management", "Time Management"]`

- **Certifications:**

1. `BA Influence (Brand Ambassador)` · `IAM Women Ambassador` · `Issued Oct 2026` · Skills: `["Human Resource Planning"]`
2. `PPKM Certificate` · `Kampus Merdeka` · `Issued Nov 2022`

- **Seed Gallery (`src/data/gallery.ts` — 4 slot awal siap ganti foto):**

1. `Worksheet Teaching Session` · `English Teacher Intern · SMPN 18 Surakarta` · `2026` · `education`
2. `English Classroom Teaching` · `University Intern · SMPN 7 Surakarta` · `2025` · `education`
3. `Community Teaching — Bersama Wujudkan Karsa` · `Vice Chair 2 & Volunteer · Sekolah Angsana` · `2024` · `education`
4. `Community Service Event (Pengabdian Masyarakat)` · `Master of Ceremony · HIMARIS` · `2024` · `hosting`

---

## 6. Technical, SEO & Accessibility Requirements

- **Bilingual i18n (`EN` default / `ID`):** Disimpan di `localStorage` (`key: "afifah-lang"`), pergantian bahasa instan tanpa _reload_, dan memperbarui atribut `document.documentElement.lang`.
- **Metadata (`src/app/layout.tsx`):**
- `title`: `Afifah Ayu — EFL Teacher, MC, Event Host & Broadcasting`
- `description`: `Personal brand hub of Afifah Ayu (Afifah Ayu Izzah Az-Zahra) — EFL Teacher, MC, Event Host, and Community Leader based in Surakarta, Central Java.`

- `openGraph` & `twitter` card lengkap merujuk ke `/og-image.png`.

- **In-App Browser Resilience:** Semua tautan eksternal wajib menggunakan `target="_blank" rel="noopener noreferrer"`; tombol `Copy Bio` / `Copy Email` wajib memiliki fallback jika `navigator.clipboard` dibatasi di _in-app browser_ Instagram/TikTok.
- **Accessibility (WCAG 2.1 AA):**
- Hanya 1 tag `<h1>` per halaman (di Hero).
- Kontras warna teks memenuhi rasio minimum `4.5:1`.
- Tab di `#journey` menggunakan atribut `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`.
- `VoiceButton` memiliki `aria-label` dinamis (`"Play voice introduction"` / `"Pause voice introduction"`).

- **Performance:** Gunakan `next/image` dengan `priority` khusus di foto Hero dan lazy-loading di galeri. Pastikan tidak ada _layout shift_ (CLS ~ 0).

---

## 7. Definition of Done (Agent Self-Verification)

Sebelum menyerahkan hasil ke human developer, AI coding agent **wajib** memverifikasi poin berikut:

1. Seluruh file di `src/data/` terisi data riil (tidak ada _Lorem Ipsum_ atau nama dummy).
2. Komponen `VoiceButton` terpasang rapi di dalam `#about`, terhubung ke `/audio/voice-intro.mp3`, dan menampilkan _Toast_ ramah saat file audio belum ada (tanpa uncaught error).
3. Toggle bahasa `EN | ID` mengganti 100% teks antarmuka termasuk isi tab `#journey`, layanan `#services`, dan _Short Speaker Bio_.
4. Periksa layout di viewport mobile (`390px`) dan desktop (`1280px`): tidak ada _horizontal overflow_ (`overflow-x`), tombol minimal tinggi `44px`, dan tidak ada gambar rusak.
5. Buat file `public/audio/README.md` berisi catatan singkat format & penamaan file audio (`voice-intro.mp3`, direkomendasikan MP3 128kbps < 300KB).
6. Jalankan dan pastikan lulus bersih:

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`

---

## 8. Human Handoff Checklist (Bagian Checking & Deployment Kamu)

Setelah agent selesai ngoding, ini daftar cepat yang tinggal kamu cek dan isi sebelum _deploy_:

- **Drop Audio:** Taruh hasil render suaramu di `public/audio/voice-intro.mp3`, lalu tes tombol _Play/Pause_ di section **About Me**.
- **Drop Foto Asli:** Ganti placeholder foto Hero (`public/images/hero-portrait.webp`) dan 4–6 foto galeri di `public/images/gallery/`.
- **Isi Kontak & Tautan:** Update baris bertanda `// TODO_DEPLOY` di `src/data/profile.ts` (nomor WhatsApp, URL LinkedIn, Instagram, dan opsional link Google Drive Press Photos / PDF CV).
- **Verifikasi 1 Fakta dengan Kakakmu:** Pastikan status kuliahnya (`2023 – Present` vs `"graduate"` di bio LinkedIn) sudah sesuai di teks `src/data/i18n.ts` sebelum domain dirilis.

- **Tes di HP Langsung:** Cek hasil _deploy preview_ lewat browser HP (dan buka lewat tautan DM/bio Instagram) untuk memastikan tombol WhatsApp, _Copy Bio_, dan _Voice Button_ berjalan mulus.
