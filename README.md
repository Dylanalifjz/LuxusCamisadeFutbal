# ⚽ LXS Elite - National Team Jersey Marketplace

[![React](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple?style=for-the-badge&logo=vite)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-emerald?style=for-the-badge&logo=supabase)](https://supabase.com/)

**LXS Elite** adalah aplikasi web e-commerce premium yang dirancang khusus untuk katalog dan pemesanan Jersey Tim Nasional Sepak Bola berkualitas tinggi (*Player Spec* & *Elite Match Wear*). Aplikasi ini menyajikan katalog lengkap dari **10 Negara** dengan masing-masing varian **Home** dan **Away** (Total **20 Varian Jersey**) dengan detail visual yang kaya, filter canggih, fitur *bulk order*, serta integrasi database cloud menggunakan Supabase.

---

## ✨ Fitur Utama

### 🛒 1. Katalog Jersey Lengkap (20 Varian)
Koleksi lengkap 10 negara besar dunia dengan jersey kandang (*Home*) dan tandang (*Away*):
*   **Argentina** (Home & Away - Adidas)
*   **Brazil** (Home & Away - Nike)
*   **Portugal** (Home & Away - Nike)
*   **France** (Home & Away - Nike)
*   **Italy** (Home & Away - Puma)
*   **Norway** (Home & Away - Nike)
*   **Morocco/Marocco** (Home & Away - Puma)
*   **Spain** (Home & Away - Adidas)
*   **Belgium** (Home & Away - Adidas)
*   **Germany** (Home & Away - Adidas)

### 📐 2. Harga Dinamis Berdasarkan Ukuran (Size-Based Pricing)
Sistem penentuan harga yang fleksibel dan otomatis berubah di halaman detail saat pembeli memilih kategori ukuran dewasa maupun anak-anak:

| Kategori | Ukuran | Detail Label | Harga (IDR) |
| :--- | :---: | :--- | :--- |
| **Anak-Anak** | **Kids XS** | Usia 4-5 Thn (86-96cm) | **Rp 600.000** |
| | **Kids S** | Usia 6-8 Thn (96-104cm) | **Rp 700.000** |
| | **Kids M** | Usia 9-11 Thn (104-112cm) | **Rp 800.000** |
| | **Kids L** | Usia 12-14 Thn (Unavailable) | *Out of Stock* |
| **Dewasa** | **XS** | Chest 86cm | **Rp 800.000** |
| | **S** | Chest 92cm | **Rp 800.000** |
| | **M** | Chest 98cm | **Rp 1.000.000** |
| | **L** | Chest 104cm | **Rp 1.200.000** |
| | **XL** | Chest 110cm | **Rp 1.300.000** |
| | **XXL** | Chest 116cm | **Rp 1.500.000** |

### 🔍 3. Filter & Pencarian Tingkat Tinggi
*   **Filter Federasi/Konfederasi**: UEFA, CONMEBOL, CAF.
*   **Filter Brand**: Nike, Adidas, Puma.
*   **Filter Ukuran & Harga**: Filter instan berdasarkan ketersediaan ukuran atau rentang harga tertentu.
*   **Pencarian Cepat**: Cari jersey berdasarkan nama negara, tipe jersey, atau detail edisi.

### 📦 4. Bulk Quick Order & Simulasi Pemesanan
*   **Formulir Pemesanan Interaktif**: Pilih ukuran, masukkan nama punggung, nomor punggung impian, jenis bahan (*AEROREADY*, *HEAT.RDY*, *ULTRAWEAVE*), dan status *Authentic Patch*.
*   **Bulk Order**: Fitur untuk memesan banyak jersey sekaligus dalam satu aksi cepat.
*   **Simulasi Rute**: Penghitungan jarak pengiriman menggunakan titik awal pengguna ke pusat distribusi secara interaktif.

### 💾 5. Integrasi Database Supabase
Aplikasi mendukung dual-mode penyimpanan data:
*   **Local State**: Menggunakan data mock super lengkap di memori jika Supabase belum dikonfigurasi.
*   **Supabase Mode**: Secara otomatis sinkron dengan tabel PostgreSQL di Supabase jika variabel lingkungan (`env`) dikonfigurasi.

---

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript, Vite.
*   **Styling**: Tailwind CSS v4 (Desain modern, bersih, dengan skema warna premium hijau botol `#0f3e29` & hitam elegan).
*   **Animasi**: Motion React (Interaksi transisi kartu dan modal yang halus).
*   **Icons**: Lucide React.
*   **Database**: Supabase / PostgreSQL (Skema tabel & DDL lengkap didefinisikan dalam `migration.sql`).

---

## 🚀 Panduan Menjalankan Project di Lokal (Step-by-Step)

Ikuti langkah-langkah di bawah ini untuk mengunduh, menginstal, dan menjalankan aplikasi LXS Elite di komputer lokal Anda.

### 📌 Prasyarat (Prerequisites)
Sebelum memulai, pastikan komputer Anda sudah terinstal:
1.  **Node.js** (Versi v18 atau lebih baru direkomendasikan). Unduh di [nodejs.org](https://nodejs.org/).
2.  **Git** (Opsional, untuk clone repository).

---

### Step 1: Clone atau Download Project
Buka terminal Anda dan jalankan perintah berikut untuk meng-clone repository ini:
```bash
git clone <url-repository-anda>
cd react-example
```
*Atau, jika Anda mengunduh file ZIP, ekstrak file tersebut dan buka folder hasil ekstrak di terminal atau VS Code.*

---

### Step 2: Instalasi Dependensi (npm install)
Jalankan perintah berikut di root directory project untuk menginstal semua package dan dependensi yang diperlukan:
```bash
npm install
```

---

### Step 3: Konfigurasi Environment Variables (.env)
1. Salin file template `.env.example` dan ubah namanya menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Buka file `.env` di text editor Anda dan masukkan kredensial Supabase Anda (Jika ingin menggunakan database cloud):
   ```env
   VITE_SUPABASE_URL="https://your-supabase-project.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-anon-public-api-key"
   ```
   *Catatan: Jika Anda tidak mengisi kredensial ini, aplikasi akan berjalan menggunakan **Local State Mode** (data statis lokal berkualitas tinggi tetap berfungsi 100% lancar).*

---

### Step 4: Setup Database di Supabase (Opsional)
Jika Anda menggunakan Supabase, Anda harus membuat tabel dan memasukkan 20 data jersey awal menggunakan skema yang sudah kami siapkan:
1. Buka dashboard proyek Supabase Anda.
2. Pergi ke menu **SQL Editor**.
3. Buka file **`migration.sql`** yang ada di root directory project ini, salin seluruh kodenya.
4. Tempel (*paste*) kode tersebut ke SQL Editor Supabase Anda, lalu klik **Run**.
5. Script ini akan membuat tabel bernama `jerseys` dan memasukkan data lengkap 20 varian jersey beserta konfigurasinya secara instan!

---

### Step 5: Jalankan Aplikasi di Mode Pengembangan (Local Dev Server)
Sekarang, jalankan server lokal dengan perintah:
```bash
npm run dev
```
Setelah berhasil dijalankan, terminal akan menampilkan URL lokal seperti berikut:
```text
  VITE v6.2.3  ready in 321 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.1.5:3000/
```
Buka browser Anda dan akses halaman `http://localhost:3000` untuk melihat aplikasi!

---

### Step 6: Build untuk Produksi (Production Build)
Untuk melakukan kompilasi aplikasi agar siap dideploy ke server produksi (seperti Vercel, Netlify, atau Cloud Run), jalankan:
```bash
npm run build
```
Perintah ini akan menghasilkan folder **`dist/`** yang berisi file HTML, JS, dan CSS statis yang sangat optimal dan terkompresi. Anda dapat melakukan preview hasil build lokal dengan menjalankan:
```bash
npm run preview
```

---

## 📂 Struktur Folder Utama

```text
├── assets/                 # Aset gambar statis & icon pendukung
├── src/
│   ├── components/         # Komponen UI modular
│   │   ├── JerseyCard.tsx           # Kartu katalog jersey satuan
│   │   ├── JerseyDetailModal.tsx    # Modal detail jersey + Opsi Ukuran & Harga
│   │   ├── NikeCategorySidebar.tsx  # Sidebar filter dinamis (Kategori, Brand, Size, dll)
│   │   ├── BrandLogosHeader.tsx     # Header bar premium
│   │   └── BulkQuickOrderModal.tsx  # Modal pemesanan massal cepat
│   ├── data/
│   │   └── jerseys.ts      # Dataset lokal 20 jersey & default size prices
│   ├── lib/
│   │   └── supabase.ts     # Client initialization untuk integrasi Supabase
│   ├── utils/
│   │   ├── formatters.ts        # Helper pemformatan uang Rupiah (IDR)
│   │   ├── translations.ts      # Dukungan translasi bahasa
│   │   └── generateMigration.ts # Script generator file migration.sql dari dataset TS
│   ├── App.tsx             # Halaman utama aplikasi (dashboard & alur transaksi)
│   ├── index.css           # Styling global (Tailwind CSS v4 config)
│   ├── main.tsx            # Entry point React
│   └── types.ts            # Definisi tipe data TypeScript (Jersey, Size, Order, dll)
├── migration.sql           # DDL & DML SQL Script siap pakai untuk Supabase
├── package.json            # Daftar script & dependensi project
└── tsconfig.json           # Konfigurasi TypeScript compiler
```

---

## 📋 Catatan Tambahan

*   **Pembaruan Script SQL**: Jika Anda memodifikasi file `/src/data/jerseys.ts` dan ingin menyinkronkan data migrasi SQL baru, Anda dapat menjalankan:
    ```bash
    npx tsx src/utils/generateMigration.ts
    ```
    Script ini akan memperbarui file `migration.sql` di root directory secara otomatis!
*   **Keamanan RLS (Row Level Security)**: File `migration.sql` sudah dilengkapi dengan konfigurasi keamanan dasar Supabase, memungkinkan semua pengunjung membaca tabel `jerseys` secara publik (*public read-only access*).

---

## 🤝 Kontribusi

Kontribusi selalu diterima! Jika Anda menemukan bug, memiliki saran perbaikan, atau ingin menambahkan fitur baru, silakan lakukan fork pada repository ini atau buat pull request.

**Dibuat dengan dedikasi untuk pencinta sepak bola dunia! 🌟**
