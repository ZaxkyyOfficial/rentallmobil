// src/components/MyBookings.jsx
import { getBookings, deleteBooking } from "../utils/bookings";
import { getCurrentUser, isLoggedIn } from "../utils/auth";
import { useEffect, useState } from "react";
import { FaUsers, FaGasPump, FaCogs, FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      setBookings([]);
      return;
    }
    const arr = getBookings(user.email);
    setBookings(arr);
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Hapus pemesanan ini?")) return;
    deleteBooking(id);
    setBookings((s) => s.filter((b) => b.id !== id));
  };

  if (!isLoggedIn()) {
    return (
      <section style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#9ca3af" }}>Silakan masuk untuk melihat pemesanan Anda.</p>
      </section>
    );
  }

  return (
    <section style={{ background: "#f8fafc", minHeight: "100vh", padding: "40px 0" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: 36, margin: 0 }}>Pemesanan Saya</h2>
            <p style={{ color: "#6b7280", marginTop: 6 }}>Riwayat pemesanan Anda — disimpan di perangkat ini.</p>
          </div>
        </div>

        {bookings.length === 0 ? (
          <p style={{ marginTop: 40, textAlign: "center", color: "#9ca3af" }}>Belum ada pemesanan.</p>
        ) : (
          <div style={{ marginTop: 30, display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            {bookings.map((b) => (
              <div key={b.id} style={{ background: "#fff", borderRadius: 12, boxShadow: "0 6px 20px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                <img src={b.image} alt={b.car} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                <div style={{ padding: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 20 }}>{b.car}</h3>
                  <p style={{ color: "#6b7280", marginTop: 6 }}>{b.city} • {b.seats} • {b.fuel}</p>

                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, alignItems: "center" }}>
                    <div style={{ display: "grid", gap: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><FaCalendarAlt style={{ color: "#2563eb" }} /> <span>{b.startDate} → {b.endDate}</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><FaMoneyBillWave style={{ color: "#16a34a" }} /> <strong>Rp {Number(b.total).toLocaleString("id-ID")}</strong></div>
                    </div>

                    <div style={{ display: "grid", gap: 8 }}>
                      <button onClick={() => handleDelete(b.id)} style={{ background: "#ef4444", color: "#fff", border: 0, padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>Hapus</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
