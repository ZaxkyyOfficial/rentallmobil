// src/components/Navbar.jsx
import { FaCarSide, FaSearch, FaPlus } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { isLoggedIn, logoutUser, getCurrentUser } from "../utils/auth";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scroll, setScroll] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const logged = isLoggedIn();
  const user = getCurrentUser();

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 15);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, []);

  const handleTambahMobil = () => {
    if (!logged) return navigate("/login");
    navigate("/dashboard");
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        background: scroll ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: "blur(10px)",
        borderBottom: scroll ? "1px solid #e5e7eb" : "none",
        transition: "0.3s",
        zIndex: 20,
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "14px 0",
          alignItems: "center",
        }}
      >
        <Link to="/" style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "linear-gradient(135deg,#2563eb,#3b82f6)",
              color: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: 20,
            }}
          >
            <FaCarSide />
          </div>

          <strong style={{ fontSize: 20 }}>
            Rental<span style={{ color: "#2563eb" }}>Mobil</span>
          </strong>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Link to="/" style={{ color: pathname === "/" ? "#2563eb" : "#0f172a", textDecoration: "none" }}>Beranda</Link>
          <Link to="/tentang" style={{ color: pathname === "/tentang" ? "#2563eb" : "#0f172a", textDecoration: "none" }}>Tentang</Link>
          <Link to="/daftar-mobil" style={{ color: pathname === "/daftar-mobil" ? "#2563eb" : "#0f172a", textDecoration: "none" }}>Daftar Mobil</Link>
          <Link to={logged ? "/pemesanan" : "/login"}>Pemesanan Saya</Link>

          <div style={{ position: "relative" }}>
            <FaSearch style={{ position: "absolute", top: 10, left: 10, color: "#94a3b8" }} />
            <input
              placeholder="Cari mobil..."
              style={{
                padding: "8px 12px 8px 32px",
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            />
          </div>

          <button
            onClick={handleTambahMobil}
            style={{
              border: "2px solid #2563eb",
              padding: "8px 14px",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "transparent",
              color: "#2563eb",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <FaPlus /> Tambah Mobil
          </button>

          {logged ? (
            <div style={{ position: "relative" }} ref={dropdownRef}>
              <button
                onClick={() => setOpenDropdown((s) => !s)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#2563eb",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: 10,
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    (user && user.name) || "User"
                  )}&background=2563eb&color=fff`}
                  alt="avatar"
                  style={{ width: 26, height: 26, borderRadius: "50%" }}
                />
                {(user && user.name.split(" ")[0]) || "User"}
              </button>

              <div
                style={{
                  position: "absolute",
                  top: "110%",
                  right: 0,
                  background: "#fff",
                  minWidth: 180,
                  borderRadius: 12,
                  boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
                  padding: 10,
                  zIndex: 30,
                  opacity: openDropdown ? 1 : 0,
                  transform: openDropdown ? "translateY(0px)" : "translateY(-8px)",
                  pointerEvents: openDropdown ? "auto" : "none",
                  transition: "opacity 0.28s ease, transform 0.28s ease",
                }}
              >
                <Link to="/dashboard" style={{ display: "block", padding: "10px 12px", borderRadius: 8, textDecoration: "none", color: "#0f172a" }}>
                  Dashboard
                </Link>

                <Link to="/pemesanan" style={{ display: "block", padding: "10px 12px", borderRadius: 8, textDecoration: "none", color: "#0f172a" }}>
                  Pemesanan Saya
                </Link>

                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: "none",
                    background: "transparent",
                    color: "#ef4444",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" style={{ background: "linear-gradient(135deg,#2563eb,#3b82f6)", padding: "10px 20px", borderRadius: 8, color: "#fff", fontWeight: 600, textDecoration: "none" }}>
              Masuk
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
