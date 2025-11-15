import { FaFacebookF, FaTwitter, FaInstagram, FaCarSide } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="footer" style={{ background: "#fff" }}>
      <div className="container footer-grid">
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 20,
                boxShadow: "0 4px 10px rgba(37,99,235,0.3)",
              }}
            >
              <FaCarSide />
            </div>
            <strong
              style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f172a" }}
            >
              Sewa<span style={{ color: "#2563eb" }}>Mobil</span>
            </strong>
          </div>

          <p style={{ color: "var(--muted)" }}>
            Layanan sewa mobil profesional dengan berbagai pilihan kendaraan
            mewah maupun harian yang siap memenuhi kebutuhan perjalanan Anda.
          </p>

          <div className="footer-icons" style={{ display: "flex", gap: 12 }}>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a href="mailto:info@sewamobil.com" aria-label="Email">
              <SiGmail />
            </a>
          </div>
        </div>

        <div>
          <h4>Tautan Cepat</h4>
          <div style={{ display: "grid", gap: 8, color: "var(--muted)" }}>
            <a href="/">Beranda</a>
            <a href="#cars">Daftar Mobil</a>
            <a href="/dashboard">Tambah Mobil</a>
            <a href="#about">Tentang Kami</a>
          </div>
        </div>

        <div>
          <h4>Informasi</h4>
          <div style={{ display: "grid", gap: 8, color: "var(--muted)" }}>
            <a href="#help">Pusat Bantuan</a>
            <a href="#terms">Syarat & Ketentuan</a>
            <a href="#privacy">Kebijakan Privasi</a>
            <a href="#insurance">Asuransi</a>
          </div>
        </div>

        <div>
          <h4>Kontak</h4>
          <div style={{ display: "grid", gap: 6, color: "var(--muted)" }}>
            <span>Jl. Wijaya Kusuma No. 26</span>
            <span>Probolinggo, Indonesia</span>
            <span>+62 895 0439 8845</span>
            <span>arifiyantobahtyar@gmail.com</span>
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          marginTop: 32,
        }}
      />

      <div
        className="container"
        style={{
          padding: "16px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          color: "#64748b",
          fontSize: 14,
        }}
      >
        <div style={{ flex: 1, minWidth: 200 }}>
          © 2025{" "}
          <strong style={{ color: "#0f172a" }}>Zaxkyy Software House</strong>. All
          rights reserved.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#privacy"
            style={{
              textDecoration: "none",
              color: "#475569",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
          >
            Privacy
          </a>
          <div style={{ width: 1, height: 16, background: "#cbd5e1" }} />
          <a
            href="#terms"
            style={{
              textDecoration: "none",
              color: "#475569",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
          >
            Terms
          </a>
          <div style={{ width: 1, height: 16, background: "#cbd5e1" }} />
          <a
            href="#cookies"
            style={{
              textDecoration: "none",
              color: "#475569",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
          >
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
