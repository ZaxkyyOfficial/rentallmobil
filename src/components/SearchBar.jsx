import { FaMapMarkerAlt, FaCalendarAlt, FaSearch } from "react-icons/fa";

export default function SearchBar() {
  return (
    <div className="glass search">
      <div className="search-field">
        <label>
          <FaMapMarkerAlt className="icon" /> Lokasi Penjemputan
        </label>
        <select className="input">
          <option>Pilih Lokasi</option>
          <option>Probolinggo</option>
          <option>Jakarta</option>
          <option>Surabaya</option>
          <option>Malang</option>
        </select>
      </div>

      <div className="search-field">
        <label>
          <FaCalendarAlt className="icon" /> Tanggal Penjemputan
        </label>
        <input className="input" type="date" />
      </div>

      <div className="search-field">
        <label>
          <FaCalendarAlt className="icon" /> Tanggal Pengembalian
        </label>
        <input className="input" type="date" />
      </div>

      <button className="btn search-btn">
        <FaSearch /> Cari Mobil
      </button>
    </div>
  );
}
