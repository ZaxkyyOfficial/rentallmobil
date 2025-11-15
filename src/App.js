// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import DaftarMobil from "./pages/DaftarMobil";
import MyBookings from "./components/MyBookings";
import Tentang from "./pages/Tentang"; 

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import { isLoggedIn, getCurrentUser } from "./utils/auth";

import "./App.css";
import "./index.css";

// PROTECTED ROUTE
function ProtectedRoute({ children, adminOnly = false }) {
  if (!isLoggedIn()) return <Navigate to="/login" />;

  const user = getCurrentUser();

  // Jika hanya admin yang boleh
  if (adminOnly && user.role !== "admin") return <Navigate to="/" />;

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC (Navbar aktif) */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/daftar-mobil"
          element={
            <MainLayout>
              <DaftarMobil />
            </MainLayout>
          }
        />

        {/* Protected - User harus login */}
        <Route
          path="/pemesanan"
          element={
            <ProtectedRoute>
              <MainLayout>
                <MyBookings />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* ADMIN DASHBOARD (tanpa Navbar) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute adminOnly={false}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* TENTANG PAGE */}
        <Route
          path="/tentang"
          element={
            <MainLayout>
              <Tentang />
            </MainLayout>
          }
        />

        {/* AUTH PAGES */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Fallback 404 Redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
