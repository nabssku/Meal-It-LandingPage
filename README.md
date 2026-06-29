# 🥗 MEALIT Landing Page — Makan Sehat, Budget Tetap Irit

[![Framework - Next.js](https://img.shields.io/badge/Framework-Next.js%2016-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![Styling - TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Deployment - Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)
[![SEO - Optimized](https://img.shields.io/badge/SEO-Optimized-green?style=for-the-badge&logo=google)](https://search.google.com/)

MEALIT adalah landing page modern dan responsif yang dirancang untuk asisten perencanaan makan cerdas (*Smart Meal Assistant*). Memadukan AI Planner, pelacakan anggaran (*Nutri-Wallet*), dan vendor makanan sehat terverifikasi, aplikasi ini membantu profesional sibuk dan mahasiswa untuk menjaga pola makan bernutrisi tanpa menguras dompet.

---

## ✨ Fitur Utama

- **🚀 Integrasi Web Aplikasi**: Tombol **Log In** & **Get Started** pada navigasi langsung terintegrasi secara dinamis dengan web app utama di [meal-it-id.vercel.app](https://meal-it-id.vercel.app).
- **🌿 Desain Modern & Premium**: Estetika modern menggunakan Google Fonts **Plus Jakarta Sans**, warna bertema alam (*emerald, forest greens*), transisi mulus, dan kartu interaktif dengan efek *glow*.
- **📱 Responsif & Adaptif**: Navigasi laci seluler (*mobile drawer*) yang dioptimalkan untuk performa layar sentuh yang mulus.
- **✨ Smooth Scrolling**: Pengalaman navigasi web yang elegan dan mulus dengan integrasi **Lenis Smooth Scroll**.
- **📋 FAQ Interaktif**: Halaman FAQ dinamis dengan fitur **pencarian instan** dan filter berbasis kategori.
- **⚙️ Konfigurasi Berbasis Data**: Seluruh konten dikelola secara terpusat melalui file JSON `src/data/siteData.json` untuk kemudahan pemeliharaan dan lokalisasi konten.

---

## 🔍 Optimasi SEO & Skema Struktur Data

Landing page ini telah dikonfigurasi penuh dengan praktik terbaik SEO modern:

*   **Meta Tags Komprehensif**: Kustomisasi judul halaman, deskripsi deskriptif, kata kunci, dan kepemilikan author.
*   **OpenGraph & Twitter Cards**: Tampilan berbagi sosial yang menarik dengan gambar pratinjau (*preview image*) berukuran 1200x630px untuk WhatsApp, LinkedIn, Slack, Telegram, dan Twitter.
*   **Canonical Links**: Pencegahan duplikasi konten dengan tag `alternates.canonical` yang merujuk pada alamat situs utama secara dinamis.
*   **JSON-LD Structured Data**:
    *   **Organization Schema**: Membantu Google mengidentifikasi profil brand MEALIT dan link resminya.
    *   **WebSite Schema**: Mengaktifkan kotak pencarian tautan situs (*Sitelinks Searchbox*) langsung di halaman pencarian Google.
    *   **FAQPage Schema**: Menampilkan akordeon FAQ secara kaya (*Rich Snippets*) langsung pada hasil pencarian Google (SERP).
*   **Semantic HTML5 & Accessibility**: Struktur heading yang rapi (menggunakan single `<h1>` per halaman) dan tag semantik (`<header>`, `<main>`, `<section>`, `<footer>`).

---

## 🛠️ Tech Stack & Dependencies

*   **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
*   **Bahasa**: JavaScript (React 19)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Scroll Engine**: [Lenis Scroll v1.3](https://github.com/darkroomengineering/lenis)
*   **Iconography**: Google Material Symbols Outlined

---

## 📂 Struktur Proyek

```bash
├── public/                  # Aset statis & ikon
├── src/
│   ├── app/
│   │   ├── about/           # Halaman About Us (Server Component dengan SEO Metadata)
│   │   ├── faq/             # Halaman FAQ (Server-injected FAQPage JSON-LD Schema)
│   │   ├── globals.css      # Desain sistem CSS utama
│   │   ├── layout.js        # Layout utama (Organization & WebSite JSON-LD Schema)
│   │   └── page.js          # Halaman Utama / Landing Page
│   ├── components/
│   │   ├── Header.js        # Navigasi utama dengan link dinamis ke Web App
│   │   ├── Footer.js        # Footer dengan tautan produk dan legalitas
│   │   ├── RippleButton.js  # Tombol interaktif dengan efek riak air
│   │   └── LenisProvider.js # Inisialisasi Smooth Scroll
│   └── data/
│       └── siteData.json    # File konfigurasi konten landing page global
```

---

## ⚙️ Cara Memulai (Local Development)

### 1. Kloning Repositori & Masuk ke Direktori
```bash
git clone https://github.com/username/Meal-It-Landingpage.git
cd Meal-It-Landingpage
```

### 2. Instal Dependensi
```bash
npm install
```

### 3. Jalankan Development Server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) pada browser Anda untuk melihat hasilnya.

### 4. Build untuk Produksi
```bash
npm run build
npm run start
```

---

## 🤝 Kontributor

*   **Derrick M Hanif** — CEO & Founder
*   **Salsabila Ayu Azhara** — Head of Product & UI/UX
*   **Nabil Sahsada Suratno** — Lead Developer
