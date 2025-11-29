# 📧 Email Notification Backend Setup Guide

Aplikasi sekarang terintegrasi dengan **Nodemailer + Gmail SMTP** untuk mengirim email notifikasi deadline otomatis.

## 🚀 Quick Start

### 1. Setup Gmail App Password

Karena Gmail tidak memperbolehkan password akun reguler, kita perlu membuat **App Password**:

**Steps:**
1. Buka https://myaccount.google.com
2. Pilih **Security** (kiri)
3. Aktifkan **2-Step Verification** jika belum aktif
4. Setelah aktif, cari **App passwords** (bawah di Security menu)
5. Pilih:
   - Device: Windows Computer (atau device Anda)
   - App: Mail
6. Google akan generate 16-character password
   - Copy password tersebut (tanpa spasi)

### 2. Setup File `.env`

Buka file `.env` di root folder project:

```
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-16-char-app-password
```

**Contoh:**
```
GMAIL_USER=john.doe@gmail.com
GMAIL_PASSWORD=abcdefghijklmnop
```

### 3. Jalankan Backend Server

Di terminal (PowerShell) di folder project:

```powershell
npm run server
```

Output yang diharapkan:
```
🚀 TaskHub Email Backend running at http://localhost:5000
📧 Email endpoint: POST http://localhost:5000/api/send-email
✅ Email service ready to send notifications
```

### 4. Jalankan Frontend (Terminal Lain)

Buka PowerShell baru, lalu:

```powershell
npm run dev
```

Frontend akan berjalan di `http://localhost:3000/`

### 5. (Optional) Jalankan Kedua Sekaligus

Jika ingin menjalankan both backend + frontend dalam satu command:

```powershell
npm run dev:all
```

---

## 📬 Cara Kerja

1. **Frontend** (`src/App.tsx`):
   - Setiap menit, check deadline task
   - Jika deadline 3 hari, 1 hari, atau overdue → trigger notification

2. **Backend** (`server.js`):
   - Terima request dari frontend
   - Kirim email via Gmail SMTP
   - Log result di console

3. **Penerima Email**:
   - Email dikirim ke alamat yang di-assign ke task
   - Subject & body berbeda untuk overdue vs deadline-approaching

---

## 🔧 Troubleshooting

### ❌ Error: "Invalid login: 534"
- Gmail App Password salah
- Pastikan copy 16 character password tanpa spasi dari https://myaccount.google.com/apppasswords

### ❌ Error: "connect ECONNREFUSED 127.0.0.1:5000"
- Backend server belum running
- Jalankan `npm run server` di terminal lain

### ❌ Email tidak terkirim
- Buka server console, lihat error message
- Pastikan `.env` file sudah di-setup
- Gmail account harus punya 2-Step Verification aktif

---

## 📊 Testing Email Sending

Untuk test cepat, buat task baru dengan:
- **Due Date**: Hari ini (akan trigger "overdue" email)
- **Assign to**: Team member yang email-nya valid

Dalam 1 menit, email akan dikirim. Cek:
- Server console: melihat "✅ Email sent..."
- Gmail inbox: cek apakah email masuk

---

## 🎯 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GMAIL_USER` | ✅ Yes | Email Gmail Anda |
| `GMAIL_PASSWORD` | ✅ Yes | App Password dari https://myaccount.google.com/apppasswords |

---

## 📝 Notes

- Backend hanya mengirim email real saat ada deadline
- Notifikasi juga tetap tampil di UI (NotificationCenter)
- Email dikirim sekali per task-member-deadline combination
- Interval check: setiap 60 detik (configurable di `App.tsx`)

---

**Selamat! Email notification system sudah siap. 🎉**
