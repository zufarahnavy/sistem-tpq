# Panduan Instalasi — Sistem Monitoring Santri (TPA Nurul Jannah) v1.2.0

Versi teks dari halaman panduan interaktif. Kerjakan di laptop/komputer, ±40–60 menit.

**Yang Anda perlukan**
- Akun Google yang akan menjadi pemilik aplikasi (spreadsheet, folder Drive, dan email reset password memakai akun ini).
- 11 berkas backend: `appsscript.json`, `Config.gs`, `Inti.gs`, `Db.gs`, `Auth.gs`, `Code.gs`, `Beranda.gs`, `Pengaturan.gs`, `DataInduk.gs`, `Setup.gs`, `DataDemo.gs`.
- ZIP frontend `santri-frontend-v1.2.0.zip` (isinya langsung `index.html`, `config.js`, `assets/`, `aset/`).
- Akun GitHub dan Git di komputer.

---

## A. Backend — Google Apps Script

1. **Buat proyek.** Buka https://script.google.com/home/projects/create, ganti judul menjadi `Sistem Monitoring Santri Backend`.
2. **Tampilkan manifes.** ⚙ Setelan proyek → centang *Tampilkan file manifes "appsscript.json" di editor*.
3. **Tempel 11 berkas** sesuai urutan di bawah:
   - `appsscript.json` sudah ada → ganti seluruh isinya.
   - `Kode.gs` bawaan → ⋮ → *Ganti nama* menjadi `Config` lalu ganti isinya.
   - Berkas lain: **+** di samping *Berkas* → *Skrip* → beri nama (tanpa `.gs`) → tempel isi → **Ctrl+S**.

   | No | Berkas | Isi |
   |---|---|---|
   | 1 | appsscript.json | Zona waktu WIB, izin akses, setelan Web App |
   | 2 | Config.gs | Struktur 26 sheet, folder Drive, pembaca Script Properties |
   | 3 | Inti.gs | Aturan dashboard, peran, validasi (sama dengan mode demo) |
   | 4 | Db.gs | Penghubung Google Sheets dengan cache cepat |
   | 5 | Auth.gs | Masuk, keluar, ganti & reset password, sesi |
   | 6 | Code.gs | Pintu masuk API: cek peran, kunci simpan, anti dobel |
   | 7 | Beranda.gs | Dashboard, setoran hafalan, notifikasi |
   | 8 | Pengaturan.gs | Identitas, tema, teks & slideshow halaman masuk |
   | 9 | DataInduk.gs | Data santri, impor, foto privat, kelas & kamar, pengguna |
   | 10 | Setup.gs | autoSetup, data demo, reset Admin, backup & trigger |
   | 11 | DataDemo.gs | Pembangkit data contoh (opsional, tetap ditempel) |

4. **Jalankan `autoSetup` sekali.** Buka `Setup.gs`, pilih fungsi `autoSetup` → ▷ Jalankan → *Tinjau izin* → pilih akun → *Lanjutan* → *Buka … (tidak aman)* → *Izinkan*. Tunggu log **SETUP SELESAI**.
   Fungsi ini membuat folder Drive (privat), spreadsheet 27 sheet, pengaturan bawaan, Admin pertama, kunci keamanan, serta trigger. Aman dijalankan ulang; data dan password lama tidak ditimpa.
5. **Catat password Admin pertama** dari log (`Username : admin`, `Password : …`). Hanya tampil sekali. Hilang? Jalankan `resetSandiAdmin`.
6. **Deploy.** Deploy → Deployment baru → ⚙ → *Aplikasi web*. Jalankan sebagai **Saya**, akses **Siapa saja** → Deploy → salin URL berakhiran `/exec`.
7. **Tes.** Buka URL `/exec` di browser; harus tampil teks yang diawali `{"ok":true`.

> Rahasia (kunci keamanan `PEPPER`, ID spreadsheet & folder) tersimpan di **Script Properties**, bukan di kode. Jangan menghapusnya dan jangan menambah editor proyek sembarangan.

## B. Frontend — GitHub Pages

1. **Ekstrak** `santri-frontend-v1.2.0.zip`. Folder hasil ekstrak (`santri-frontend-v1.2.0`) harus langsung berisi `index.html`. Folder inilah yang dikirim ke GitHub — jangan dibungkus folder lain, jangan masukkan berkas `.gs`.
2. **Isi `config.js`** (Notepad), ganti seluruh isinya:
   ```js
   window.APP_CONFIG = {
     MODE: 'live',
     GAS_URL: 'https://script.google.com/macros/s/XXXX/exec',
     APP_ID: 'nj',
     TIMEOUT_MS: 25000
   };
   ```
3. **Git (sekali saja):** `git config --global user.name "Nama Anda"` dan `git config --global user.email "email@contoh.com"`.
4. **Buat repository** di https://github.com/new — **Public**, tanpa README.
5. **Kirim.** Buka PowerShell di folder frontend (ketik `powershell` di kolom alamat Explorer). Pastikan `dir` menampilkan `index.html`, lalu:
   ```
   git init
   git add .
   git commit -m "Sistem Monitoring Santri v1.2.0"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
   Bila diminta password, pakai *Personal Access Token* (https://github.com/settings/tokens, centang `repo`), bukan password akun.
6. **Aktifkan Pages.** Repository → Settings → Pages → *Deploy from a branch* → `main` / `(root)` → Save. Setelah 1–2 menit situs tersedia di `https://USERNAME.github.io/NAMA-REPO/`. Centang *Enforce HTTPS*.

Pembaruan berikutnya: `git add .` → `git commit -m "…"` → `git push`. Jangan memakai tombol *Upload files* di web GitHub (struktur folder rusak).

## C. Masuk pertama & setelan awal

1. **Masuk** di `https://USERNAME.github.io/NAMA-REPO/#/masuk` dengan `admin` + password dari A5. Aplikasi langsung meminta **password baru** (minimal 8 karakter, huruf dan angka).
2. **Identitas & tema:** Pengaturan → *Identitas & Tema* → isi nama, tagline, alamat, telepon, email → *Simpan identitas*. Ubah warna/huruf bila perlu → *Simpan tema*.
3. **Slideshow halaman masuk:** Pengaturan → *Tampilan Login*.
   - Gambar ideal **1920 × 1080 px** (mendatar 16:9), minimal 1280 × 720; **JPG/PNG/WebP**, maks. 15 MB (otomatis dikompres); maks. **6 gambar**.
   - Objek utama **di tengah** (laptop memotong sisi kiri-kanan, HP memotong atas-bawah). Hindari gambar bertulisan/berlogo.
   - Langkah: *Unggah gambar* (atau tarik berkas ke kotak) → isi keterangan & kredit → atur urutan ↑↓ → pilih efek (Pudar/Geser/Zoom perlahan), lama tiap gambar, kegelapan lapisan → cek *Pratinjau* Laptop & HP → **Simpan perubahan**.
   - Gambar disimpan di folder Drive **Slide Login (publik)** dan bisa dilihat siapa saja yang punya tautannya (karena tampil sebelum login). Jangan memakai foto berisi data pribadi; foto santri hanya dengan izin orang tua. Folder Drive lain tetap privat.
   - Gambar yang dikeluarkan dari daftar dipindah ke Sampah Drive. Tombol *Gambar bawaan* mengembalikan 4 gambar awal.
4. **Kelas, kamar & santri:** Kelas & Kamar → *Tambah* (wali kelas, pengajar, pembina kamar). Lalu Data Santri → *Impor* → *Unduh templat* → isi di Excel → pilih berkasnya. Baris yang salah ditandai merah sebelum dikirim; santri dengan No. WhatsApp wali yang sama otomatis menjadi saudara (satu data wali). Kelas/kamar yang belum ada bisa dibuat otomatis.
5. **Akun orang tua:** buka profil santri → *Buat akun orang tua*, atau menu Pengguna → *Tambah* (peran Orang Tua → pilih data wali). Password sementara tampil sekali; tombol *Kirim via WhatsApp* membuka WhatsApp Anda dengan pesan berisi username & password (Anda sendiri yang menekan kirim).
6. **Data demo (opsional):** jalankan `isiDataDemo` (±1–3 menit) → tombol akun demo tampil di halaman masuk (password `demo1234`; Admin demo: `admin.demo`). Untuk server khusus demo, `aturSegarDemoHarian` memperbarui data contoh setiap malam.
7. **Sebelum dipakai sungguhan:** jalankan `hapusDataDemo`. Hanya data & akun contoh yang dihapus; Admin Anda, pengaturan, dan data asli aman.
8. **Cek kesehatan:** jalankan `cekKesehatan` — jumlah baris tiap sheet, status cache, trigger, kuota email, backup terakhir.

## D. Pasang di HP

- Android (Chrome): buka situs → ⋮ → *Instal aplikasi* / *Tambahkan ke layar utama*.
- iPhone (Safari): buka situs → *Bagikan* → *Tambahkan ke Layar Utama*.

## Fungsi yang dijalankan dari editor Apps Script

| Fungsi | Kegunaan |
|---|---|
| `autoSetup` | Pemasangan awal / perbaikan struktur (aman diulang) |
| `resetSandiAdmin` | Password sementara baru untuk Admin |
| `isiDataDemo` / `hapusDataDemo` / `segarkanDataDemo` | Data contoh |
| `aktifkanLoginDemo` / `matikanLoginDemo` | Tombol akun demo di halaman masuk |
| `aturSegarDemoHarian` | Data demo diperbarui otomatis pukul 02.00 |
| `matikanPemanasan` / `nyalakanPemanasan` | Trigger pemanas cache 10 menit |
| `bersihkanCache` | Paksa baca ulang seluruh data dari Sheets |
| `cekKesehatan` | Ringkasan kondisi server |

Trigger otomatis: `pemanas` (10 menit), `harian` (01.00: bersihkan sesi, rapikan log, backup 14 hari), `saatSheetDiubah` (edit manual di Sheets langsung terbaca).

## Memperbarui backend (mis. dari v1.1.0 ke v1.2.0)

1. Ganti isi semua berkas `.gs` dengan versi baru, lalu **tambahkan berkas baru** `DataInduk.gs` (**+** → *Skrip* → nama `DataInduk`). Simpan.
2. **Deploy → Kelola deployment → ✏️ → Versi: Versi baru → Deploy**. Jangan membuat deployment baru (URL `/exec` berubah).
3. Selesai. Permintaan pertama setelah pembaruan otomatis menambah sheet/kolom baru (mis. `Foto_Santri`, kolom `foto_ver`) tanpa mengubah data lama. Tidak perlu menjalankan `autoSetup`.
4. Frontend: ganti isi folder repository dengan isi ZIP baru (**kecuali `config.js` milik Anda**), lalu `git add .` → `git commit -m "v1.2.0"` → `git push`.

## Jika ada masalah

| Gejala | Solusi |
|---|---|
| "Konfigurasi belum lengkap" | `config.js` belum diisi URL `/exec`; ulangi B2 lalu push |
| Tidak bisa terhubung ke server | URL harus berakhiran `/exec` dan akses deployment *Siapa saja* |
| "… is not defined" saat Jalankan | Ada berkas yang belum ditempel/disimpan |
| Situs 404 | Folder yang di-push salah; `index.html` harus paling atas di repository |
| Lupa password Admin / terkunci | `resetSandiAdmin`; akun lain terbuka sendiri setelah 15 menit |
| "Server sedang memproses permintaan lain" | Tunggu 3–5 detik lalu ulangi |
| Unggah slide ditolak (Workspace) | Minta admin Workspace mengizinkan berbagi tautan, atau pakai *Tambah dari tautan* |
| Gambar slide tidak tampil | Berkas di folder *Slide Login (publik)* terhapus/izinnya berubah; unggah ulang |
| Edit di Sheets belum tampil | Tombol muat ulang di aplikasi atau `bersihkanCache` |
| Tombol akun demo masih tampil | `hapusDataDemo` atau `matikanLoginDemo` |
| Tampilan masih versi lama | Ctrl+Shift+R, atau tutup penuh aplikasi di HP |
| Impor: "Kolom wajib tidak ditemukan" | Baris pertama berkas harus judul kolom. Pakai *Unduh templat* agar judulnya cocok |
| Impor: kelas "belum ada" | Centang *Buat kelas/kamar yang belum ada*, atau samakan penulisan dengan nama di menu Kelas & Kamar |
| Format .xls ditolak | Buka di Excel → *Simpan Sebagai* → *Buku Kerja Excel (.xlsx)* atau CSV |
| Foto santri tidak tampil | Foto disimpan privat di folder Drive *Foto Santri*; jangan pindahkan/hapus berkasnya. Unggah ulang dari form santri |
| Lupa password akun orang tua | Menu Pengguna → ikon kunci → *Reset password* → kirim password sementara lewat WhatsApp |
