# HIMATIKA UTY — Official Company Profile

Website profil resmi **Himpunan Mahasiswa Informatika Universitas Teknologi Yogyakarta (HIMATIKA UTY) — Kabinet Renaisance (Kepengurusan 2025/2026)** dengan Hero 3D WebGL Kampus 1 UTY dan animasi GSAP.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Mengubah Konten & Placeholder

Seluruh teks, divisi, pengurus, program kerja, galeri, dan kontak tersimpan di satu file:
- `src/data/himatikaData.ts`

Cari tag `[PLACEHOLDER:` di file tersebut untuk melengkapi data yang belum diisi.

## Deploy ke cPanel (`himatikauty.or.id`)

Setiap push ke branch `main` otomatis dibuild oleh GitHub Actions (`.github/workflows/build-cpanel.yml`) dan hasilnya dipublikasikan ke branch **`cpanel`** (lengkap dengan `.htaccess` dan `.cpanel.yml`).

Di cPanel → **Git Version Control**:
1. Clone `https://github.com/Himatika-x-Ristek/himalanding.git` dan pilih branch **`cpanel`**.
2. Klik **Manage → Pull or Deploy → Update from Remote → Deploy HEAD Commit**.
3. File statis otomatis tersalin ke `public_html/`.
