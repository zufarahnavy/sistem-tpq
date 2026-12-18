# Sistem Monitoring Santri — TPA Nurul Jannah (Frontend v1.2.0 · Tahap 3A)

Folder ini adalah **hasil build siap upload** ke GitHub Pages. Folder inilah yang di-`git init` (isinya `index.html`, `config.js`, `assets/`, `aset/`). Jangan masukkan berkas backend `.gs` ke sini.

Panduan pemasangan lengkap (backend Apps Script + GitHub Pages): lihat `PANDUAN-INSTALASI.md`.

## Baru di Tahap 3A — Data Induk
- **Data Santri**: cari (nama/NIS/wali), filter kelas/status/kamar, urut per kolom, 10/25/50 baris, tambah/ubah/nonaktifkan, aksi massal (pindah kelas, atur kamar, ubah status)
- **Impor Excel/CSV**: unduh templat, pratinjau & pemeriksaan di perangkat sebelum dikirim, santri bersaudara otomatis satu data wali, kelas/kamar baru bisa dibuat otomatis
- **Ekspor Excel** dengan kolom yang sama dengan templat impor (bisa diedit lalu diimpor ulang)
- **Foto santri** dikompres di perangkat dan disimpan **privat** (tidak pernah lewat tautan publik)
- **Profil digital santri**: ringkasan, biodata, ngaji, hafalan, adab, prestasi, pelanggaran, kehadiran, kesehatan, SPP — tab mengikuti hak akses
- **Perkembangan** di akun orang tua (pilih anak) dan santri
- **Kelas & Kamar**: wali kelas, pengajar tambahan, pembina kamar, kapasitas, jumlah santri
- **Pengguna** (khusus Admin): tambah akun, hubungkan ke wali/santri, reset password (password sementara tampil sekali + kirim lewat WhatsApp), buka kunci, nonaktifkan; tab **Log Aktivitas**

## Tahap 2
- Backend Google Apps Script siap pakai (mode `live`) dengan aturan bisnis yang sama persis dengan mode demo
- Slideshow latar halaman masuk, diatur Admin di **Pengaturan › Tampilan Login** (unggah, urutan, efek, durasi, kegelapan, pratinjau laptop & HP)
- **Pengaturan › Identitas & Tema**: nama lembaga, kontak, warna, jenis & ukuran huruf, cek keterbacaan
- Lupa password dengan kode 8 karakter lewat email (berlaku 30 menit); Admin baru wajib membuat password sendiri

## Isi Tahap 1
- Halaman masuk dua panel + lupa password (sesuai referensi UI)
- Kerangka aplikasi: sidebar bisa diciutkan, laci menu di HP, navigasi bawah 5 tombol, pencarian santri (`/` atau Ctrl+K), notifikasi, ganti password
- Dashboard per peran: Admin & Pengasuh (12 KPI), Ustaz (setoran hari ini + input cepat), Keuangan, Asrama, Orang Tua, Santri
- Menu tampil sesuai hak akses PRD Bagian 3; modul yang belum dibangun menunjukkan isi yang menyusul (Tahap 3B–3E)
- Mode demo lengkap (± 314 santri, 6 bulan data) yang berjalan di browser tanpa server
- PWA: bisa dipasang ke layar utama, aset tersimpan di perangkat

## Mencoba (mode demo)
Buka situs, lalu klik salah satu tombol akun demo di halaman masuk. Semua akun memakai password `demo1234`:

| Peran | Username |
|---|---|
| Admin | `admin` (mode live: `admin.demo`) |
| Pengasuh | `pengasuh` |
| Ustaz | `ustaz` |
| Keuangan | `keuangan` |
| Asrama | `asrama` |
| Orang Tua | `wali` |
| Santri | `santri` |

Perubahan data demo tersimpan di browser. Admin dapat mengembalikannya lewat menu akun → **Atur ulang data demo**.
Di mode live, tombol akun demo hanya muncul bila Admin menjalankan `isiDataDemo()` di Apps Script.

## config.js (boleh diedit tanpa build ulang)
```js
window.APP_CONFIG = {
  MODE: 'demo',     // 'live' = terhubung ke backend Apps Script
  GAS_URL: '',      // URL Web App berakhiran /exec
  APP_ID: 'nj',     // ganti bila memasang lebih dari satu aplikasi di domain yang sama
  TIMEOUT_MS: 25000,
  DEMO_LATENCY_MS: 220
};
```
Untuk mode `live`, isi `MODE: 'live'` dan `GAS_URL` dengan URL Web App (lihat PANDUAN-INSTALASI.md).

## Upload ke GitHub Pages (ringkas)
1. Ekstrak ZIP ini. Buka terminal **di folder hasil ekstraksi** (yang berisi `index.html`).
2. `git init` → `git add .` → `git commit -m "Upload pertama"` → `git branch -M main`
3. `git remote add origin https://github.com/USERNAME/NAMA-REPO.git` → `git push -u origin main`
4. Di GitHub: Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.

Jangan memakai tombol "Upload files" di web GitHub: struktur folder `assets/` dan `aset/` bisa rusak.

## Kredit foto
- Foto santri contoh (Unsplash, lisensi Unsplash): Qasim Sadiq, Assad Tanoli, Bonnie Musweswe, Omar Elsharawy, Raw Riz, Umar ben, Hasan Almasi. Hanya untuk demo; ganti dengan foto milik lembaga saat dipakai sungguhan.
- Gambar slideshow bawaan (`aset/slide/`, Unsplash): SR, Ali Burhan, Masjid Pogung Dalangan, Alim.
