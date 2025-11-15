import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    FaChartBar,
    FaCar,
    FaUsers,
    FaCogs,
    FaReceipt,
    FaPlus,
    FaTrashAlt,
    FaHome, // Icon baru untuk Home
    FaUserCircle, // Icon baru untuk User
} from "react-icons/fa";

import { getCars, addCar, deleteCar } from "../data/cars";
import { getBookings, deleteBooking } from "../utils/bookings";
import { getAllUsers, getCurrentUser, isLoggedIn } from "../utils/auth";

// Gaya umum yang akan digunakan berulang
const styles = {
    // Layout
    dashboardContainer: {
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        minHeight: "100vh",
        background: "#f4f7fa", // Background lebih cerah
        fontFamily: "Arial, sans-serif",
    },
    sidebar: {
        background: "#1e293b", // Biru tua (slate-800)
        color: "#f8fafc",
        padding: "24px 20px",
        boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
    },
    mainContent: {
        padding: 32,
    },
    // Sidebar Item
    menuItemBase: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        width: "100%",
        padding: "12px 16px",
        borderRadius: 8,
        marginBottom: 8,
        border: "none",
        fontSize: 15,
        cursor: "pointer",
        transition: "background 0.3s, color 0.3s",
    },
    activeMenu: {
        background: "#3b82f6", // Biru cerah (blue-500)
        color: "#fff",
    },
    inactiveMenu: {
        background: "none",
        color: "#cbd5e1",
    },
    // Card
    card: {
        background: "#ffffff",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        border: "1px solid #e2e8f0",
    },
    cardTitle: {
        fontSize: 14,
        color: "#64748b", // Abu-abu gelap
        marginBottom: 4,
        textTransform: "uppercase",
    },
    cardValue: {
        fontSize: 32,
        fontWeight: 700,
        color: "#1e293b",
    },
    // Form Input
    inputField: {
        padding: "10px 12px",
        borderRadius: 6,
        border: "1px solid #e2e8f0",
        outline: "none",
        transition: "border-color 0.3s",
        marginBottom: 10,
    },
    // Table
    table: {
        width: "100%",
        marginTop: 15,
        borderCollapse: "separate", // Untuk border-radius
        borderSpacing: "0 8px", // Spasi antar baris
    },
    tableHead: {
        textAlign: "left",
        padding: "10px 15px",
        backgroundColor: "#eef2ff", // Light blue background for header
        color: "#1e293b",
        fontWeight: 600,
        fontSize: 13,
        textTransform: "uppercase",
    },
    tableRow: {
        background: "#ffffff",
        borderRadius: 8,
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.2s",
    },
    tableCell: {
        padding: "12px 15px",
        border: "none",
        fontSize: 14,
        color: "#334155",
        whiteSpace: "nowrap",
    },
    tableAction: {
        cursor: "pointer",
        color: "#ef4444", // Merah untuk hapus
        transition: "opacity 0.2s",
        marginLeft: 10,
    },
    // Button
    primaryButton: {
        marginTop: 15,
        background: "#3b82f6",
        color: "#fff",
        padding: "10px 15px",
        borderRadius: 8,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontWeight: 600,
        transition: "background 0.3s",
    },
};

export default function Dashboard() {
    const [activeMenu, setActiveMenu] = useState("dashboard");
    const [cars, setCars] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [newCar, setNewCar] = useState({
        title: "",
        type: "",
        price: "",
        city: "",
        seats: "",
        fuel: "",
        trans: "",
        image: null, // Ubah dari "" ke null
    });

    const logged = isLoggedIn();
    const current = getCurrentUser();

    useEffect(() => {
        setCars(getCars());
        setBookings(getBookings());
        setUsers(getAllUsers());
    }, []);

    // Convert image file -> base64
    const handleImageConvert = (file) => {
        return new Promise((resolve) => {
            if (!file) return resolve("");
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
        });
    };

    // Tambah mobil
    const handleAddCar = async () => {
        if (!newCar.title || !newCar.price)
            return alert("Nama dan harga wajib diisi!");

        const base64Img = await handleImageConvert(newCar.image);

        const carToSave = {
            ...newCar,
            id: Date.now(),
            price: Number(newCar.price),
            image: base64Img, // simpan base64
        };

        addCar(carToSave);
        setCars(getCars());

        alert("Mobil ditambahkan!");

        setNewCar({
            title: "",
            type: "",
            price: "",
            city: "",
            seats: "",
            fuel: "",
            trans: "",
            image: null,
        });
    };

    const handleDeleteCar = (id) => {
        if (!window.confirm("Hapus mobil ini?")) return;
        deleteCar(id);
        setCars(getCars());
    };

    const handleDeleteBooking = (id) => {
        if (!window.confirm("Hapus pemesanan?")) return;
        deleteBooking(id);
        setBookings(getBookings());
    };

    // Style untuk link di sidebar
    const linkStyle = {
        color: "#93c5fd",
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 12,
        textDecoration: "none",
        transition: "color 0.2s",
    };

    if (!logged) {
        return (
            <div style={{ padding: 40 }}>
                <h2>Anda belum login.</h2>
                <Link to="/login" style={{ color: "#3b82f6" }}>Masuk di sini</Link>
            </div>
        );
    }

    // ======================
    // USER DASHBOARD
    // ======================
    if (current.role !== "admin") {
        return (
            <div style={{ ...styles.dashboardContainer, gridTemplateColumns: "220px 1fr" }}>

                {/* Sidebar User */}
                <aside style={styles.sidebar}>
                    <h3 style={{ marginBottom: 30, color: "#fff" }}>User Panel</h3>

                    <Link to="/" style={linkStyle}>
                        <FaHome /> Home
                    </Link>

                    <Link to="/pemesanan" style={linkStyle}>
                        <FaReceipt /> Pemesanan Saya
                    </Link>

                    <div style={{ marginTop: 30, color: "#94a3b8", fontSize: 13, borderTop: "1px solid #334155", paddingTop: 15 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                            <FaUserCircle /> User:
                        </div>
                        <strong>{current.email}</strong>
                    </div>
                </aside>

                {/* Main */}
                <main style={styles.mainContent}>
                    <h2>Halo, {current.name}! 👋</h2>
                    <p style={{ color: "#64748b" }}>Selamat datang di panel pengguna Anda. Gunakan menu di kiri untuk melihat riwayat pemesanan Anda.</p>
                </main>
            </div>
        );
    }

    // ======================
    // ADMIN DASHBOARD
    // ======================

    return (
        <div style={styles.dashboardContainer}>

            {/* Sidebar Admin */}
            <aside style={styles.sidebar}>
                <h2 style={{ marginBottom: 30, color: "#fff" }}>🛠️ Admin Panel</h2>

                <Link to="/" style={{ ...linkStyle, marginBottom: 20 }}>
                    ← Kembali ke Beranda
                </Link>

                {[
                    { id: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
                    { id: "cars", label: "Mobil", icon: <FaCar /> },
                    { id: "bookings", label: "Pemesanan", icon: <FaReceipt /> },
                    { id: "users", label: "Pengguna", icon: <FaUsers /> },
                    { id: "settings", label: "Pengaturan", icon: <FaCogs /> },
                ].map((m) => {
                    const isActive = activeMenu === m.id;
                    return (
                        <button
                            key={m.id}
                            onClick={() => setActiveMenu(m.id)}
                            style={{
                                ...styles.menuItemBase,
                                ...(isActive ? styles.activeMenu : styles.inactiveMenu),
                            }}
                        >
                            {m.icon} {m.label}
                        </button>
                    );
                })}
            </aside>

            {/* Main */}
            <main style={styles.mainContent}>
                {/* DASHBOARD */}
                {activeMenu === "dashboard" && (
                    <>
                        <h2 style={{ color: "#1e293b" }}>Ringkasan Dashboard 📊</h2>
                        <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", marginTop: 20 }}>
                            <div style={styles.card}>
                                <div style={styles.cardTitle}>Total Armada</div>
                                <div style={styles.cardValue}>{cars.length}</div>
                            </div>

                            <div style={styles.card}>
                                <div style={styles.cardTitle}>Pemesanan Baru</div>
                                <div style={styles.cardValue}>{bookings.length}</div>
                            </div>

                            <div style={styles.card}>
                                <div style={styles.cardTitle}>Akun Pengguna</div>
                                <div style={styles.cardValue}>{users.length}</div>
                            </div>
                        </div>
                    </>
                )}

                {/* MOBIL */}
                {activeMenu === "cars" && (
                    <div style={styles.card}>
                        <h3 style={{ marginBottom: 20, color: "#1e293b" }}>Tambah Mobil Baru ➕</h3>

                        {/* FORM */}
                        <div style={{ display: "grid", gap: 15, gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))" }}>
                            <input style={styles.inputField} placeholder="Title (e.g., BMW X5)" value={newCar.title} onChange={(e) => setNewCar({ ...newCar, title: e.target.value })} />
                            <input style={styles.inputField} placeholder="Type (e.g., SUV · 2006)" value={newCar.type} onChange={(e) => setNewCar({ ...newCar, type: e.target.value })} />
                            <input style={styles.inputField} placeholder="City" value={newCar.city} onChange={(e) => setNewCar({ ...newCar, city: e.target.value })} />
                            <input style={styles.inputField} placeholder="Seats (e.g., 4 Seats)" value={newCar.seats} onChange={(e) => setNewCar({ ...newCar, seats: e.target.value })} />
                            <input style={styles.inputField} placeholder="Fuel (e.g., Hybrid)" value={newCar.fuel} onChange={(e) => setNewCar({ ...newCar, fuel: e.target.value })} />
                            <input style={styles.inputField} placeholder="Transmission (e.g., Automatic)" value={newCar.trans} onChange={(e) => setNewCar({ ...newCar, trans: e.target.value })} />
                            <input style={styles.inputField} type="number" placeholder="Price (Rp)" value={newCar.price} onChange={(e) => setNewCar({ ...newCar, price: e.target.value })} />

                            <label style={{ ...styles.inputField, display: "flex", alignItems: "center", cursor: "pointer", color: newCar.image ? "#1e293b" : "#64748b" }}>
                                {newCar.image ? `File: ${newCar.image.name}` : 'Pilih Gambar'}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setNewCar({ ...newCar, image: e.target.files[0] })}
                                    style={{ display: 'none' }}
                                />
                            </label>

                        </div>

                        <button onClick={handleAddCar} style={styles.primaryButton}>
                            <FaPlus /> Tambah Mobil
                        </button>

                        {/* LIST MOBIL */}
                        <h3 style={{ marginTop: 30, marginBottom: 5, color: "#1e293b" }}>Daftar Mobil 🚗</h3>
                        <div style={{ overflowX: "auto" }}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={{ ...styles.tableHead, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>Nama</th>
                                        <th style={styles.tableHead}>Tipe</th>
                                        <th style={styles.tableHead}>Kota</th>
                                        <th style={styles.tableHead}>Harga/Hari</th>
                                        <th style={{ ...styles.tableHead, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cars.map((c) => (
                                        <tr key={c.id} style={styles.tableRow}>
                                            <td style={{ ...styles.tableCell, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>{c.title}</td>
                                            <td style={styles.tableCell}>{c.type}</td>
                                            <td style={styles.tableCell}>{c.city}</td>
                                            <td style={styles.tableCell}>**Rp {Number(c.price).toLocaleString()}**</td>
                                            <td style={{ ...styles.tableCell, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>
                                                <FaTrashAlt style={styles.tableAction} onClick={() => handleDeleteCar(c.id)} title="Hapus Mobil" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* PEMESANAN */}
                {activeMenu === "bookings" && (
                    <div style={styles.card}>
                        <h3 style={{ marginBottom: 20, color: "#1e293b" }}>Daftar Pemesanan 📋</h3>
                        <div style={{ overflowX: "auto" }}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={{ ...styles.tableHead, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>User</th>
                                        <th style={styles.tableHead}>Mobil</th>
                                        <th style={styles.tableHead}>Tanggal Ambil</th>
                                        <th style={styles.tableHead}>Tanggal Kembali</th>
                                        <th style={styles.tableHead}>Total Biaya</th>
                                        <th style={{ ...styles.tableHead, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((b) => (
                                        <tr key={b.id} style={styles.tableRow}>
                                            <td style={{ ...styles.tableCell, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>{b.userEmail}</td>
                                            <td style={styles.tableCell}>{b.car}</td>
                                            <td style={styles.tableCell}>{b.startDate}</td>
                                            <td style={styles.tableCell}>{b.endDate}</td>
                                            <td style={styles.tableCell}>**Rp {Number(b.total).toLocaleString()}**</td>
                                            <td style={{ ...styles.tableCell, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>
                                                <FaTrashAlt style={styles.tableAction} onClick={() => handleDeleteBooking(b.id)} title="Hapus Pemesanan" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* PENGGUNA */}
                {activeMenu === "users" && (
                    <div style={styles.card}>
                        <h3 style={{ marginBottom: 20, color: "#1e293b" }}>Daftar Pengguna 👥</h3>
                        <div style={{ overflowX: "auto" }}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={{ ...styles.tableHead, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>Nama</th>
                                        <th style={styles.tableHead}>Email</th>
                                        <th style={{ ...styles.tableHead, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>Role</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u, i) => (
                                        <tr key={i} style={styles.tableRow}>
                                            <td style={{ ...styles.tableCell, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>{u.name}</td>
                                            <td style={styles.tableCell}>{u.email}</td>
                                            <td style={{ ...styles.tableCell, textTransform: "capitalize", fontWeight: 600, color: u.role === 'admin' ? '#f59e0b' : '#3b82f6', borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>{u.role}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* PENGATURAN (SETTINGS) */}
                {activeMenu === "settings" && (
                    <div style={styles.card}>
                        <h3 style={{ marginBottom: 20, color: "#1e293b" }}>Pengaturan Sistem ⚙️</h3>
                        <p style={{ color: "#64748b" }}>Area ini dikhususkan untuk konfigurasi sistem seperti manajemen API Key, notifikasi, atau log aktivitas. (Fungsionalitas belum diimplementasikan)</p>
                    </div>
                )}

            </main>
        </div>
    );
}