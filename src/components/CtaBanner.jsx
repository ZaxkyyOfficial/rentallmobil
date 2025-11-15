import carCta from "../assets/car-cta.png"; 

export default function CtaBanner() {
  return (
    <section className="section">
      <div className="container cta">
        <div>
          <div className="badge">Lihat semua mobil →</div>
          <h2 style={{ fontSize: 34, margin: "8px 0 10px" }}>
            Punya Mobil Mewah?
          </h2>
          <p style={{ opacity: 0.9 }}>
            Hasilkan pendapatan pasif dengan menyewakan mobil Anda di SewaMobil.
            Kami menangani asuransi, verifikasi pengemudi, dan pembayaran aman —
            jadi Anda bisa mendapatkan penghasilan tambahan tanpa repot!
          </p>
          <button className="btn" style={{ marginTop: 16 }}>
            Daftarkan Mobil Anda
          </button>
        </div>

        <img src={carCta} alt="Mobil mewah" style={{ borderRadius: 20 }} />
      </div>
    </section>
  );
}
