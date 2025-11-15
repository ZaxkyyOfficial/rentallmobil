// src/pages/DaftarMobil.jsx
import { useState } from "react";
import carsData from "../data/cars";
import { addBooking } from "../utils/bookings";
import { getCurrentUser, isLoggedIn } from "../utils/auth";
import { useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaGasPump,
  FaCogs,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";

export default function DaftarMobil() {
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [notif, setNotif] = useState(false);
  const navigate = useNavigate();

  const cars = carsData.getCars();

  const filteredCars = cars.filter((car) => {
    const q = query.trim().toLowerCase();
    const matchQuery = !q || car.title.toLowerCase().includes(q) || (car.type || "").toLowerCase().includes(q) || (car.city || "").toLowerCase().includes(q);
    const matchFilter = filterType === "All" || (car.type || "").toLowerCase().includes(filterType.toLowerCase());
    return matchQuery && matchFilter;
  });

  const handleBooking = (car) => {
    if (!isLoggedIn()) return navigate("/login");
    // ask user for start date and days
    const start = window.prompt("Masukkan tanggal mulai (YYYY-MM-DD)", "");
    if (!start) return;
    // very simple date validation
    const sd = new Date(start);
    if (isNaN(sd.getTime())) return alert("Format tanggal salah");
    const daysStr = window.prompt("Lama sewa (hari)", "1");
    const days = parseInt(daysStr || "1", 10);
    if (isNaN(days) || days < 1) return alert("Masukkan lama sewa minimal 1 hari");

    const endDate = new Date(sd);
    endDate.setDate(sd.getDate() + days);

    const total = car.price * days;
    const user = getCurrentUser();

    addBooking({
      carId: car.id,
      car: car.title,
      image: car.image,
      startDate: sd.toISOString().slice(0, 10),
      endDate: endDate.toISOString().slice(0, 10),
      total,
      userEmail: user.email,
      seats: car.seats,
      fuel: car.fuel,
      trans: car.trans,
      city: car.city,
    });

    setNotif(true);
    setTimeout(() => setNotif(false), 1600);
    setTimeout(() => navigate("/pemesanan"), 900);
  };

  return (
    <section className="section" style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: 30, paddingBottom: 60 }}>
        {notif && (
          <div style={{ position: "fixed", top: 18, right: 18, background: "#2563eb", color: "#fff", padding: "10px 14px", borderRadius: 10, zIndex: 999 }}>
            ✓ Berhasil ditambahkan ke Pemesanan Saya
          </div>
        )}

        <h2 style={{ textAlign: "center", marginBottom: 12, fontSize: 36 }}>Daftar Mobil Kami</h2>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 28 }}>Pilih dari berbagai kendaraan terbaik yang kami sediakan.</p>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 30 }}>
          <input placeholder="Cari berdasarkan merek, model, atau fitur..." value={query} onChange={(e) => setQuery(e.target.value)} style={{ width: "60%", padding: "12px 16px", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 15 }} />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={{ padding: "12px 18px", borderRadius: 12, border: "1px solid #e5e7eb", cursor: "pointer", fontSize: 15 }}>
            <option value="All">Semua Tipe</option>
            <option value="SUV">SUV</option>
            <option value="Sedan">Sedan</option>
          </select>
        </div>

        <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
          {filteredCars.map((car) => (
            <div key={car.id} style={{ borderRadius: 18, overflow: "hidden", background: "#fff", boxShadow: "0 4px 15px rgba(0,0,0,0.08)" }}>
              <div style={{ position: "relative" }}>
                <img src={car.image} alt={car.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                <span style={{ position: "absolute", top: 12, left: 12, background: "#2563eb", color: "#fff", padding: "6px 14px", borderRadius: 30, fontSize: 12, fontWeight: 600 }}>• Tersedia Sekarang</span>
              </div>

              <div style={{ padding: 18 }}>
                <h3 style={{ marginBottom: 6, fontSize: 20 }}>{car.title}</h3>
                <p style={{ color: "#64748b", marginBottom: 14 }}>{car.type} • {car.city}</p>

                <div style={{ display: "grid", gap: 8, color: "#475569", fontSize: 14 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaUsers /> {car.seats}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaGasPump /> {car.fuel}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaCogs /> {car.trans}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaMapMarkerAlt /> {car.city}</span>
                </div>

                <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}><FaStar style={{ color: "#facc15" }} /> 4.8</span>
                  <strong>Rp {car.price.toLocaleString("id-ID")} <span style={{ color: "#64748b", fontSize: 14 }}>/ hari</span></strong>
                </div>

                <button onClick={() => handleBooking(car)} style={{ marginTop: 16, width: "100%", background: "#2563eb", color: "#fff", padding: 14, borderRadius: 10, fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
                  Pesan Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
