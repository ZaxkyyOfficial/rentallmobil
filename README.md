# 🚗 Rental Mobil — Aplikasi Manajemen & Pemesanan Mobil (React + LocalStorage)

![React](https://img.shields.io/badge/React-18-blue?style=flat&logo=react)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)
![LocalStorage](https://img.shields.io/badge/Data-LocalStorage-orange?style=flat)
![UI](https://img.shields.io/badge/UI-Modern%20%26%20Clean-blueviolet)

Aplikasi **Rental Mobil** adalah sistem manajemen mobil, pengguna, dan pemesanan berbasis **React.js** dengan desain UI yang modern, profesional, dan responsif.  
Semua data disimpan menggunakan **HTML5 LocalStorage** sehingga tetap aman dan tidak hilang meski halaman direfresh.

Dikembangkan sebagai proyek akademik / portfolio untuk memenuhi kebutuhan pembelajaran dan simulasi aplikasi rental mobil skala kecil hingga menengah.

---

# 👨‍💻 Identitas Pengembang

**Nama:** Mohamad Zaky Bahtiar Arifianto  
**NRP:** 3125522015  
**Program Studi:** D3 Teknik Informatika  
**Institusi:** Politeknik Elektronika Negeri Surabaya

---

# ✨ Fitur Utama

## 🧑‍💼 Dashboard Admin (Premium)
- Sidebar profesional + responsive
- Statistik real-time:
  - Total Armada
  - Total Pemesanan
  - Total Pengguna
- Manajemen data lengkap:
  - 🚗 Mobil (Tambah / Hapus)
  - 👥 Pengguna
  - 📅 Pemesanan
- Data tersimpan otomatis pada LocalStorage
- UI clean menggunakan font **Inter** dan shadow lembut

## 🚗 Manajemen Mobil
- Tambah mobil menggunakan form modern
- Upload gambar (base64 / local asset)
- Semua data tersimpan di LocalStorage
- Tampilan tabel modern + responsive

## 👤 Sistem Pengguna
- Role:
  - **Admin** (akses dashboard & CRUD)
  - **User** (akses pemesanan & profil)
- Halaman login dan register modern
- Proteksi route (ProtectedRoute)

## 🧾 Pemesanan Mobil
- User dapat melakukan pemesanan
- Riwayat pemesanan berdasarkan email
- Admin dapat menghapus pemesanan
- Perhitungan otomatis harga total

## 🧭 Navigasi Modern
- Beranda
- Daftar Mobil
- Tentang
- Pemesanan Saya
- Login / Register
- Dashboard sesuai role

---

# 🖥️ Preview UI

| Halaman | Preview |
|--------|---------|
| 🏠 Beranda | ![Home](https://via.placeholder.com/900x400?text=Preview+Home) |
| 🚗 Daftar Mobil | ![Daftar Mobil](https://via.placeholder.com/900x400?text=Daftar+Mobil) |
| 🔐 Login | ![Login](https://via.placeholder.com/900x400?text=Login+Page) |
| 🧑‍💼 Dashboard Admin | ![Dashboard](https://via.placeholder.com/900x400?text=Dashboard+Admin) |
| 👤 Dashboard User | ![Dashboard User](https://via.placeholder.com/900x400?text=User+Dashboard) |

---

# 🔐 Login Credentials

## 👑 Admin
Email : admin@rental.com
Password : 123456

## 👤 User Example (Zaky)
Email : zaky@gmail.com
Password : zaky


> Anda dapat menambah user baru melalui halaman Register.

---

# 📦 Cara Instalasi & Menjalankan Proyek

1️⃣ Clone Repository
```bash
git clone https://github.com/ZaxkyyOfficial/rentalmobil.git

2️⃣ Masuk ke folder proyek
cd rentalmobil

3️⃣ Install dependencies React
npm install

Jika error, install juga:
npm install react react-dom react-icons react-router-dom

4️⃣ Jalankan aplikasi
npm start

Akses melalui browser:
👉 http://localhost:3000

📂 Struktur Folder Proyek
src/
 ├── assets/
 │   ├── car-hero.png
 ├── components/
 │   ├── CtaBanner.jsx
 │   ├── FeaturedCars.jsx
 │   ├── Footer.jsx
 │   ├── Hero.jsx
 │   ├── MyBookings.jsx
 │   ├── Navbar.jsx
 │   ├── Newsletter.jsx
 │   ├── SearchBar.jsx
 │   └── Testimonials.jsx
 ├── data/
 │   └── cars.js
 │   └── testtimonials.js
 ├── pages/
 │   ├── Home.jsx
 │   ├── Dashboard.jsx
 │   ├── DaftarMobil.jsx
 │   ├── LoginPage.jsx
 │   ├── RegisterPage.jsx
 │   └── Tentang.jsx
 ├── utils/
 │   ├── auth.js
 │   └── bookings.js
 │   └── globalStorage.js
 ├── layouts/
 │   └── MainLayout.jsx
 ├── App.js
 ├── index.js
 ├── App.css
 └── index.css

⚙️ Teknologi yang Digunakan
| Teknologi        | Keterangan              |
| ---------------- | ----------------------- |
| ⚛️ React.js      | Library UI utama        |
| 🧭 React Router  | Navigasi halaman        |
| 💾 LocalStorage  | Penyimpanan data lokal  |
| 🎨 Inter Font    | UI modern & profesional |
| 📦 React Icons   | Icon pack profesional   |
| 🖼️ Base64 Image | Upload & render gambar  |

🚀 Rencana Pengembangan (Future Update)
- Mode Gelap (Dark Mode)
- Sistem Upload Gambar ke Backend
- Report PDF Export (Pemesanan / Mobil)
- nNotifikasi Real-time (Simulasi)
- Role tambahan (Super Admin)
- Multi-language Support

📜 Lisensi

Proyek ini menggunakan lisensi MIT License — Bebas digunakan & dimodifikasi untuk kebutuhan pembelajaran maupun komersial selama mencantumkan kredit.

❤️ Kontribusi

Pull Request, issue, atau saran sangat diterima.
Silakan buka pada menu Issues di GitHub repository ini.

🙏 Terima Kasih

Terima kasih telah menggunakan aplikasi ini sebagai bahan pembelajaran atau referensi project.
Semoga bermanfaat dan memberi pengalaman terbaik!


---