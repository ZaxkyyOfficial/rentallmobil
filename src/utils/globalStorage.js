// =========================
// GLOBAL LOCAL STORAGE API
// =========================

// ---- USERS ----
export const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("current_user")) || null;

export const setCurrentUser = (user) =>
  localStorage.setItem("current_user", JSON.stringify(user));

export const logoutUser = () => localStorage.removeItem("current_user");


// ---- MOBIL ----
export const getCars = () =>
  JSON.parse(localStorage.getItem("cars_data")) || [];

export const saveCars = (cars) =>
  localStorage.setItem("cars_data", JSON.stringify(cars));


// ---- BOOKING ----
// booking disimpan PER USER

export const getBookingsByUser = (email) => {
  const data = JSON.parse(localStorage.getItem("bookings_data")) || {};
  return data[email] || [];
};

export const addBookingForUser = (email, booking) => {
  const data = JSON.parse(localStorage.getItem("bookings_data")) || {};
  if (!data[email]) data[email] = [];
  data[email].push(booking);
  localStorage.setItem("bookings_data", JSON.stringify(data));
};

export const clearBookingsForUser = (email) => {
  const data = JSON.parse(localStorage.getItem("bookings_data")) || {};
  data[email] = [];
  localStorage.setItem("bookings_data", JSON.stringify(data));
};

// ---- GET ALL BOOKINGS (ADMIN) ----
export const getAllBookings = () =>
  JSON.parse(localStorage.getItem("bookings_data")) || {};
