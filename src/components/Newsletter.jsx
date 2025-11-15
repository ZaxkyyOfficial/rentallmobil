export default function Newsletter() {
  return (
    <section className="section news">
      <div className="container">
        <h2 style={{ fontSize: 34, marginBottom: 10 }}>Jangan Lewatkan Penawaran Menarik!</h2>
        <p style={{ color: "var(--muted)", marginBottom: 18 }}>
          Berlangganan untuk mendapatkan promo terbaru, mobil keluaran baru, dan diskon eksklusif langsung di email Anda.
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input className="input" placeholder="Masukkan alamat email Anda" />
          <button className="btn">Berlangganan</button>
        </form>
      </div>
    </section>
  );
}
