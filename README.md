# Studee — Cozy Academic Task & Deadline Planner

Aplikasi perencana tugas dan tenggat waktu kuliah bertema *Cozy Forest-Sage & Parchment* dengan dukungan **Firebase (Authentication & Cloud Firestore)** dan **Mode Lokal otomatis (`localStorage`)** sebagai fallback ketika konfigurasi Firebase belum diisi.

---

## Fitur Utama

- **Autentikasi Multi-Akun + Isolasi Data:** Daftar akun baru, Sign In, Lupa Sandi, serta **Akun Demo** (`sweetie.pink@binus.ac.id` / `studee2026`). Setiap akun memiliki daftar mata kuliah, tugas, catatan, dan profil masing-masing.
- **Studio Kustomisasi Avatar SVG:** Pilih ras/karakter (Manusia, Peri, Mermaid, Elf, Kucing, Kelinci, Anjing), gender, warna kulit, warna rambut, dan latar belakang.
- **Dashboard, Statistik & Kalender Real-Time:** Menghitung progres penyelesaian semester, deadline terdekat (H-3 mendesak), filter status/matkul/pencarian, dan kalender deadline dinamis mengikuti tanggal hari ini.
- **Rak Buku Mata Kuliah 3D:**
  - Tambah, edit, dan hapus mata kuliah sendiri lengkap dengan kode SKS, dosen pengampu, jadwal, silabus, dan 6 tema warna sampul buku hardcover.
  - Klik buku untuk membuka animasi buku 3D dua halaman serta mengelola tugas langsung di dalamnya.
- **CRUD Tugas & Catatan Cepat Kuliah:** Tambah, edit, tandai selesai, hapus tugas akademik, serta simpan pengingat singkat harian.
- **Akun, Preferensi & Keamanan:** Kartu pelajar digital (*Studee Academic Pass*), ubah profil, atur preferensi pengingat, ubah kata sandi, dan hapus akun.

---

## Struktur File

- `index.html` — Struktur halaman & seluruh modal aplikasi Studee
- `styles.css` — Custom CSS (*Forest-Sage & Parchment*, buku 3D, scrollbar, animasi)
- `firebase-config.js` — Konfigurasi Firebase Web App
- `firebase-service.js` — Service autentikasi & Firestore per-user (dengan fallback `localStorage`)
- `app.js` — Controller UI, avatar customizer, kalender, rak buku, & CRUD
- `firestore.rules` — Aturan keamanan per-user Cloud Firestore
- `firebase.json` — Konfigurasi Firebase Hosting

---

## Cara Menjalankan Langsung (Mode Lokal / Demo)

Tanpa setup apa pun, aplikasi sudah langsung bekerja:
1. Buka `index.html` langsung di browser (atau gunakan VS Code Live Server / `python -m http.server`).
2. Klik **Masuk Akun Demo (sweetie. pink)** atau buat akun baru pada tab **Daftar Baru**.
3. Indikator di bagian atas workspace akan menampilkan **Local Mode (Demo)** dan seluruh perubahan tersimpan persisten di `localStorage` browser.

---

## Cara Menghubungkan ke Firebase Cloud

1. Buka [Firebase Console](https://console.firebase.google.com/) dan klik **Add project**.
2. Daftarkan aplikasi **Web (`</>`)** lalu salin objek `firebaseConfig`.
3. Buka file `firebase-config.js` dan isi nilai `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, dan `appId` milikmu.
4. Aktifkan layanan berikut di Firebase Console:
   - **Authentication** -> Sign-in method -> aktifkan **Email/Password**.
   - **Cloud Firestore** -> Create database -> pilih region terdekat (mis. `asia-southeast2` Jakarta).
5. Terapkan aturan keamanan dari `firestore.rules` (data tersimpan di koleksi `studee_users/{uid}` dan subkoleksi `courses`, `tasks`, `notes`; jika memakai 1 project Firebase bersama BiteNus, gunakan file `../firestore-combined.rules`) melalui tab **Firestore -> Rules** atau lewat CLI:
   ```bash
   firebase login
   firebase init
   firebase deploy --only firestore:rules
   ```
6. Muat ulang aplikasi — indikator otomatis berubah menjadi **Firebase Cloud Synced** (titik hijau) dan setiap akun baru akan mendapatkan 5 mata kuliah, 5 tugas awal, serta 2 catatan awal di subkoleksi Firestore miliknya sendiri.

---

## Deploy Online (Gratis)

```bash
npm install -g firebase-tools
firebase login
firebase use <PROJECT_ID_KAMU>
firebase deploy
```
Atau langsung unggah folder `studee` ini ke **Netlify Drop**, **Vercel**, atau **GitHub Pages**.
