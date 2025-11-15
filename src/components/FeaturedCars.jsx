// === components/FeaturedCars.jsx ===
import { getCars } from "../data/cars";
import { FaUsers, FaGasPump, FaCogs } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function FeaturedCars() {
  const cars = getCars().slice(0, 4); // ambil 4 mobil teratas

  return (
    <section className="section">
      <div className="container">
        <h2 style={{ textAlign: "center", fontSize: 34, marginBottom: 20 }}>
          Mobil Unggulan Kami
        </h2>
        <p style={{ textAlign: "center", color: "#6c757d", marginBottom: 40, maxWidth: 800, margin: "0 auto 40px" }}>
          Jelajahi koleksi mobil terbaik yang telah kami seleksi secara ketat. Setiap kendaraan dalam daftar ini menjanjikan kualitas, performa, dan nilai yang tak tertandingi. Temukan mobil impian Anda, mulai dari SUV tangguh hingga sedan mewah, siap menemani setiap perjalanan Anda.
        </p>
        <div
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          }}
        >
          {cars.map((car) => (
            <div
              key={car.id}
              style={{
                background: "#fff",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 4px 12px rgba(0,0,0,0.07)",
              }}
            >
              <img
                src={car.image}
                alt={car.title}
                style={{
                  width: "100%",
                  height: 160,
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: 16 }}>
                <h3 style={{ marginBottom: 6 }}>{car.title}</h3>
                <p style={{ color: "#64748b", marginBottom: 10 }}>{car.type}</p>

                <div
                  style={{
                    display: "grid",
                    gap: 6,
                    fontSize: 14,
                    color: "#475569",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <FaUsers /> {car.seats}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <FaGasPump /> {car.fuel}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <FaCogs /> {car.trans}
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <strong>
                    Rp {car.price.toLocaleString("id-ID")}
                    <span style={{ fontSize: 14, color: "#64748b" }}>/hari</span>
                  </strong>

                  <Link
                    to="/daftar-mobil"
                    style={{
                      padding: "8px 14px",
                      background: "#2563eb",
                      color: "#fff",
                      borderRadius: 8,
                      fontSize: 14,
                      textDecoration: "none",
                    }}
                  >
                    Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
