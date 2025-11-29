# Task Manager Saya 

Papan tugas interaktif ringan untuk penggunaan tim internal. Dibangun dengan React + TypeScript (Vite) di frontend dan backend kecil menggunakan Express + Nodemailer untuk opsi pengiriman email nyata.

**Status:** UI frontend telah dikembalikan ke pengalaman aplikasi tunggal (tanpa autentikasi). Backend opsional tersedia untuk mengirim email; isi file `.env` dengan App Password Gmail dan jalankan `npm run server` untuk mengaktifkan.

**Fitur Utama**
- Papan Kanban tim, pengelolaan tugas, dan indikator visual untuk tenggat waktu
- Pusat notifikasi di dalam aplikasi (simulasi)
- Opsi pengiriman notifikasi email nyata lewat `server.js` (Nodemailer + Gmail SMTP)
- UI sederhana tanpa autentikasi

**Sorotan Folder**
- `src/` — kode sumber React
- `src/components/` — komponen UI: `Header`, `Sidebar`, `KanbanBoard`, `TaskList`, `TaskStats`, `TeamMembers`, `NotificationCenter`
- `server.js` — backend Express + Nodemailer (opsional)

## Prasyarat
- Node.js 18+ (disarankan)
- npm
- (Opsional, untuk email nyata) akun Gmail dengan 2FA dan App Password

## Langkah Cepat — Hanya Frontend
1. Pasang dependensi:

```powershell
cd "d:\\KULIAH ITTS\\Semester 3\\Pemrograman Front-end\\Web UI Interaktif"
npm install
```

2. Jalankan server pengembangan:

```powershell
npm run dev
```

Buka `http://localhost:3000` di peramban.

## Opsional: Backend untuk Pengiriman Email Nyata
Repo ini berisi `server.js` kecil yang menyediakan endpoint `POST /api/send-email`. Backend menggunakan variabel lingkungan untuk autentikasi ke Gmail SMTP.

1. Buat file `.env` (atau salin dari `.env.example`) dan isi:

```
GMAIL_USER=alamat.email@mu@gmail.com
GMAIL_PASSWORD=app_password_anda_di_sini
PORT=5000
```

2. Jalankan backend:

```powershell
npm run server
```

3. (Opsional) Jalankan frontend dan backend bersamaan:

```powershell
npm run dev:all
```

Catatan:
- Untuk mengirim email melalui Gmail, Anda harus mengaktifkan 2‑Factor Authentication dan membuat App Password. App Password ini digunakan menggantikan kata sandi akun biasa saat konfigurasi SMTP.
- Jangan commit file `.env` atau kredensial ke kontrol sumber.

## Cara Aplikasi Mengirim Notifikasi
- Frontend memeriksa tenggat tugas secara berkala (setiap menit). Saat notifikasi baru dibuat, frontend menyimpannya di pusat notifikasi dalam aplikasi dan mencoba mengirim POST ke `http://localhost:5000/api/send-email` dengan JSON `{ recipient, taskTitle, daysUntilDue, type }`.
- Jika backend berjalan dan kredensial benar, email akan dikirim melalui Gmail SMTP.

## Skrip
- `npm run dev` — Jalankan server Vite untuk pengembangan
- `npm run build` — Build frontend untuk produksi
- `npm run server` — Jalankan backend pengirim email (`server.js`)
- `npm run dev:all` — Jalankan frontend dan backend secara bersamaan (membutuhkan paket `concurrently`)

## Pemecahan Masalah
- Jika tampilan putih muncul: pastikan Vite sedang berjalan dan periksa konsol peramban untuk pesan error.
- Jika backend gagal mengirim email: periksa log `server` untuk pesan kesalahan transporter dan pastikan `GMAIL_USER` serta `GMAIL_PASSWORD` (App Password) benar.
- Jika muncul error HMR terkait `@vitejs/plugin-react-swc`, mungkin ada shim kecil di `index.html`. Jika HMR stabil di mesin Anda, Anda bisa menghapus shim tersebut; bila tidak, biarkan saja.

## Langkah Lanjutan / Peningkatan Opsional
- Menyimpan tugas ke backend (SQLite, PostgreSQL, dll.) untuk menggantikan state di memori
- Menambahkan autentikasi pengguna dan dashboard berbasis peran (sebelumnya pernah diuji lalu dihapus)
- Menambahkan pengujian otomatis dan CI

## Kontak / Permintaan Lain
Kalau mau, saya bisa membantu membuat App Password Gmail, menjalankan backend, atau menambahkan penyimpanan persistensi. Sebutkan langkah yang diinginkan dan saya akan lanjut.
