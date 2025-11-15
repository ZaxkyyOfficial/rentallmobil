// src/pages/Tentang.jsx
import { FaCar, FaSmile, FaUserShield, FaTools } from "react-icons/fa";

export default function Tentang() {
  return (
    <section style={{ padding: "60px 20px", background: "#f8fafc", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", fontFamily: "Inter, sans-serif" }}>

        <h1 style={{ fontSize: 40, textAlign: "center", marginBottom: 10 }}>
          Tentang <span style={{ color: "#2563eb" }}>RentalMobil</span>
        </h1>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 17, marginBottom: 40 }}>
          Platform rental mobil modern & mudah digunakan — dibuat khusus untuk pengalaman terbaik Anda.
        </p>

        {/* Section 1 */}
        <div style={{
          background: "#fff",
          padding: 28,
          borderRadius: 16,
          boxShadow: "0 12px 32px rgba(0,0,0,0.06)",
          marginBottom: 40
        }}>
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>Siapa Kami?</h2>
          <p style={{ color: "#475569", lineHeight: 1.6 }}>
            RentalMobil adalah platform penyewaan kendaraan yang dirancang agar mudah diakses,
            cepat, dan aman. Dibangun menggunakan teknologi modern dan disimpan secara lokal,
            aplikasi ini cocok untuk simulasi projek rental mobil, bisnis kecil, UMKM, hingga
            belajar membuat sistem real-time berbasis web.
          </p>
        </div>

        {/* Section 2 - Grid Features */}
        <div style={{
          display: "grid",
          gap: 24,
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))"
        }}>
          <FeatureCard
            icon={<FaCar />}
            title="Armada Lengkap"
            desc="Berbagai jenis mobil tersedia mulai dari sedan, SUV, hingga kendaraan premium."
          />

          <FeatureCard
            icon={<FaSmile />}
            title="Mudah Digunakan"
            desc="Antarmuka modern yang simpel dan responsif membuat pemesanan lebih cepat."
          />

          <FeatureCard
            icon={<FaUserShield />}
            title="Keamanan Terjamin"
            desc="Data pemesanan dan akun Anda tersimpan aman melalui sistem local storage terisolasi."
          />

          <FeatureCard
            icon={<FaTools />}
            title="Dikembangkan Dengan Cinta"
            desc="Aplikasi ini terus dikembangkan agar semakin nyaman dan lengkap untuk digunakan."
          />
        </div>

      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: 22,
        borderRadius: 16,
        boxShadow: "0 10px 28px rgba(0,0,0,0.05)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 36,
          color: "#2563eb",
          marginBottom: 12,
        }}
      >
        {icon}
      </div>

      <h3 style={{ fontSize: 20, marginBottom: 8 }}>{title}</h3>
      <p style={{ color: "#64748b", fontSize: 15 }}>{desc}</p>
    </div>
  );
}
