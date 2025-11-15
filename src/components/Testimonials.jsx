import testimonials from "../data/testimonials";

export default function Testimonials(){
  return (
    <section className="section" style={{paddingTop:12}}>
      <div className="container">
        <h2 style={{textAlign:"center", fontSize:36, marginBottom:8}}>Apa Kata Pelanggan Kami</h2>
        <p style={{textAlign:"center", color:"var(--muted)", marginBottom:26}}>
          Temukan mengapa wisatawan memilih CarRental untuk perjalanan mewah mereka.
        </p>

        <div className="grid grid-3">
          {testimonials.map(t=>(
            <article key={t.id} className="card" style={{padding:20}}>
              <div className="testi">
                <img src={t.avatar} alt={t.name} style={{width:54, height:54, borderRadius:"50%"}}/>
                <div>
                  <div style={{fontWeight:700}}>{t.name}</div>
                  <div style={{color:"var(--muted)"}}>{t.location}</div>
                </div>
              </div>
              <div className="stars" style={{marginTop:10}}>★★★★★</div>
              <p style={{marginTop:8, color:"var(--muted)"}}>"{t.text}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
