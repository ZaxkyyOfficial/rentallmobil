// src/utils/auth.js

const USERS_KEY = "users_data";
const CURRENT_USER_KEY = "current_user";

// DEFAULT ADMIN
const defaultAdmin = {
  name: "Administrator",
  email: "admin@rental.com",
  password: "123456",
  role: "admin",
};

// Ambil semua user
export function getAllUsers() {
  let users = JSON.parse(localStorage.getItem(USERS_KEY));

  // Jika belum ada users sama sekali → buat admin default
  if (!users || !Array.isArray(users) || users.length === 0) {
    users = [defaultAdmin];
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  return users;
}

// Login user
export function loginUser(email, password) {
  const users = getAllUsers();

  const user = users.find(
    (u) => u.email === email.trim() && u.password === password.trim()
  );

  if (!user) return { success: false };

  // Simpan session login user
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

  return { success: true, user };
}

// Register user baru
export function registerUser(name, email, password) {
  const users = getAllUsers();

  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email sudah terdaftar!" };
  }

  const newUser = {
    name,
    email,
    password,
    role: "user",
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
}

// Cek login
export function isLoggedIn() {
  return localStorage.getItem(CURRENT_USER_KEY) !== null;
}

// Ambil user saat ini
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
}

// Logout
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}
