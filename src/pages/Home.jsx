// src/pages/Home.jsx
import Hero from "../components/Hero";
import FeaturedCars from "../components/FeaturedCars";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import CtaBanner from "../components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCars />
      <CtaBanner />
      <Testimonials />
      <Newsletter />
    </>
  );
}
