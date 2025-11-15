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
| 🏠 Beranda | ![Home](<img width="2521" height="1281" alt="image" src="https://github.com/user-attachments/assets/409fcb35-b64c-4b7f-a155-c3794153cd44" />
) |
| 🚗 Daftar Mobil | ![Daftar Mobil](<img width="2520" height="1403" alt="image" src="https://github.com/user-attachments/assets/bb168724-e749-4729-9c6a-10a9e0023d42" />
) |
| 🔐 Login | ![Login](<img width="605" height="492" alt="image" src="https://github.com/user-attachments/assets/a4b4f75c-9346-489c-9758-87615887587c" />
) |
| 🧑‍💼 Dashboard Admin | ![Dashboard](<img width="2544" height="1403" alt="image" src="https://github.com/user-attachments/assets/1fe9f8a9-bc01-4b13-9d04-fec56faad93b" />
) |
| 👤 Dashboard User | ![Dashboard User](<img width="2543" height="1405" alt="image" src="https://github.com/user-attachments/assets/33c87de2-b674-4d42-a3f4-fea639997268" />
) |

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
