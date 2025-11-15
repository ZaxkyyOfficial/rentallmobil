// src/utils/bookings.js
// bookings stored in localStorage; each booking has userEmail
const KEY = "rm_bookings";

function _load() {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify([]));
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(KEY, JSON.stringify([]));
    return [];
  }
}
function _save(arr) {
  localStorage.setItem(KEY, JSON.stringify(arr));
}

// add booking: expects an object { carId, carTitle, price, userEmail, startDate, endDate, total, image }
export function addBooking(booking) {
  const bookings = _load();
  bookings.push({ id: Date.now(), ...booking });
  _save(bookings);
}

// get all bookings or for a specific user
export function getBookings(userEmail = null) {
  const bookings = _load();
  if (!userEmail) return bookings;
  return bookings.filter((b) => b.userEmail === userEmail);
}

export function deleteBooking(id) {
  const bookings = _load().filter((b) => b.id !== id);
  _save(bookings);
}

export function clearBookingsForUser(userEmail) {
  const bookings = _load().filter((b) => b.userEmail !== userEmail);
  _save(bookings);
}

export function clearAllBookings() {
  _save([]);
}
