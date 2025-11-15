// src/pages/RegisterPage.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../utils/auth";
import { FaArrowLeft } from "react-icons/fa";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const submitForm = () => {
    if (!name.trim() || !email.trim() || !pass) return alert("Isi semua kolom");
    if (pass !== confirm) return alert("Password tidak sama!");
    const result = registerUser(name.trim(), email.trim(), pass);
    if (!result.success) return alert(result.message || "Gagal registrasi");
    alert("Registrasi berhasil! Silakan login.");
    navigate("/login");
  };

  return (
    <section style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8fafc" }}>
      <div style={{ width: "100%", maxWidth: 400, background: "#fff", padding: 32, borderRadius: 14, boxShadow: "0 6px 22px rgba(0,0,0,0.1)", position: "relative" }}>
        <Link to="/" style={{ position: "absolute", top: 16, left: 16 }}><FaArrowLeft /> Kembali</Link>

        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Daftar <span style={{ color: "#2563eb" }}>Rental Mobil</span></h2>

        <input placeholder="Nama Lengkap" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 10, marginBottom: 12, borderRadius: 8, width: "100%", border: "1px solid #e5e7eb" }} />
        <input placeholder="Alamat Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10, marginBottom: 12, borderRadius: 8, width: "100%", border: "1px solid #e5e7eb" }} />
        <input type="password" placeholder="Kata Sandi" value={pass} onChange={(e) => setPass(e.target.value)} style={{ padding: 10, marginBottom: 12, borderRadius: 8, width: "100%", border: "1px solid #e5e7eb" }} />
        <input type="password" placeholder="Konfirmasi Kata Sandi" value={confirm} onChange={(e) => setConfirm(e.target.value)} style={{ padding: 10, marginBottom: 12, borderRadius: 8, width: "100%", border: "1px solid #e5e7eb" }} />

        <button onClick={submitForm} style={{ width: "100%", background: "linear-gradient(135deg,#2563eb,#3b82f6)", padding: 12, color: "#fff", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Daftar Sekarang</button>

        <p style={{ textAlign: "center", marginTop: 12 }}>Sudah punya akun? <Link to="/login">Masuk</Link></p>
      </div>
    </section>
  );
}
