# SnapStrip — Studio Photobooth Interaktif

Aplikasi web photobooth modern ala photobooth viral yang dibangun sepenuhnya dengan **HTML5, CSS3, dan Vanilla JavaScript** (100% statis, tanpa framework, tanpa Node.js, dan tanpa build tools), siap langsung di-deploy ke **Vercel**.

## Struktur Proyek

```text
.
├── index.html          # Halaman utama + Tailwind CSS via CDN & gif.js CDN
├── style.css           # Custom styling, animasi flash/countdown, & @media print
├── app.js              # Logika kamera (4:3), Web Audio shutter, Canvas, GIF, & IndexedDB
├── manifest.json       # Konfigurasi PWA mode standalone
├── service-worker.js   # Caching offline untuk aset aplikasi
├── icons/
│   ├── icon.svg        # Ikon vektor aplikasi
│   ├── icon-192.png    # Ikon PWA 192x192
│   └── icon-512.png    # Ikon PWA 512x512
└── README.md           # Panduan penggunaan & deployment ke Vercel
```

## Fitur Utama

- **Kamera Studio 4:3 (`getUserMedia`)**: Mendukung kamera depan & belakang di HP, toggle **Mirror** real-time (berlaku di preview kamera maupun hasil akhir), serta mode **3 Foto** atau **4 Foto**.
- **Sesi Interaktif**: Countdown besar (`3, 2, 1`), efek **Flash** putih, suara shutter mekanis sintetis via **Web Audio API** (tanpa file audio eksternal), dan tombol **Ulangi Sesi**.
- **Kustomisasi Real-time (HTML5 Canvas 720px HD)**:
  - Perhitungan proporsi `object-fit: cover` agar foto tidak gepeng.
  - **5 Tema Frame**: Klasik Putih, Hitam Elegan, Pastel Pink, Retro Y2K, Cream Vintage.
  - **5 Filter Warna**: Normal, Grayscale (B&W), Sepia, Warm Vintage, Soft Bright.
  - **4 Dekorasi Frame**: Polos, Bintang, Hati, Polkadot.
  - Input **Teks Kustom** dan **Tanggal Otomatis** hari ini di bagian bawah strip.
- **Simpan, Unduh, & Cetak**:
  - **Galeri Saya (`IndexedDB`)**: Simpan, lihat kembali, unduh ulang, cetak ulang, atau hapus photostrip secara lokal.
  - **Unduh PNG** resolusi tinggi dengan nama file otomatis bertanggal.
  - **Unduh Boomerang (GIF)** menggunakan `gif.js` via CDN.
  - **Cetak Foto (`window.print()`)** dengan aturan `@media print` bersih untuk kertas foto 4R, 2x6 inch, atau A4.
- **PWA Ready**: Dapat di-install ke layar utama HP dalam mode `standalone`.

---

## Cara Deploy ke Vercel

> **Penting:** Browser mewajibkan koneksi **HTTPS** (atau `localhost`) untuk mengakses kamera (`navigator.mediaDevices.getUserMedia`) dan menjalankan Service Worker PWA. Vercel menyediakan HTTPS otomatis secara gratis.

### Opsi 1: Deploy Instan Lewat Drag-and-Drop (Vercel CLI / Dashboard)

Karena Vercel mendukung deploy folder statis secara langsung tanpa build step:

1. **Via Vercel CLI (paling cepat untuk folder lokal):**
   - Buka terminal di folder proyek ini, lalu jalankan:
     ```bash
     npx vercel --prod
     ```
   - Jika diminta pengaturan framework/build:
     - **Framework Preset**: pilih **Other**
     - **Build Command**: kosongkan / tekan Enter
     - **Output Directory**: `.` (titik) atau tekan Enter
2. **Atau via Vercel Dashboard (Drag & Drop):**
   - Buka [vercel.com/new](https://vercel.com/new) dan login.
   - Jika menggunakan fitur drag-and-drop folder statis / import project tanpa framework, pastikan seluruh isi folder (termasuk `index.html`, `style.css`, `app.js`, `manifest.json`, `service-worker.js`, dan folder `icons/`) ikut terunggah.

### Opsi 2: Deploy Otomatis via GitHub (Direkomendasikan)

1. Buat repository baru di GitHub (misalnya `snapstrip-photobooth`).
2. Unggah seluruh file proyek ke repository tersebut:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SnapStrip Photobooth"
   git branch -M main
   git remote add origin https://github.com/USERNAME/snapstrip-photobooth.git
   git push -u origin main
   ```
3. Buka [vercel.com/new](https://vercel.com/new), klik **Import** pada repository `snapstrip-photobooth`.
4. Pada konfigurasi proyek:
   - **Framework Preset**: `Other`
   - **Build Command**: *(biarkan kosong)*
   - **Output Directory**: *(biarkan default / `.`)*
5. Klik **Deploy**. Dalam hitungan detik, aplikasi Photobooth Anda aktif di URL `https://<nama-proyek>.vercel.app`.

---

## Menjalankan Secara Lokal (Opsional)

Untuk menguji di komputer sebelum deploy (kamera berfungsi di `http://localhost`):

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser Anda.
