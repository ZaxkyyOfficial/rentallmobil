import SearchBar from "./SearchBar";
import carHero from "../assets/car-hero.png"; 

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Layanan sewa mobil mewah</h1>
        <SearchBar />
        <img
          src={carHero} 
          alt="Luxury car on road"
          style={{
            width: "min(1100px, 96%)",
            margin: "36px auto 0",
            display: "block",
            borderRadius: "16px",
          }}
        />
      </div>
    </section>
  );
}
