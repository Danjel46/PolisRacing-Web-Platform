import { ArrowRight } from "lucide-react";
import CalendarStrip from "../components/CalendarStrip.jsx";
import DriverCard from "../components/DriverCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import heroCar from "../assets/car.png";

export default function Home({ drivers }) {
  return (
    <>
      <section className="hero">
        <img className="hero-car" src={heroCar} alt="Polis Racing Formula car" />
        <div className="hero-copy">
          <p>POLIS RACING</p>
          <h1><span>RACE</span> ACADEMY</h1>
          <h2>DRIVEN BY PASSION.<br />BUILT FOR THE FUTURE.</h2>
          <a href="#about" className="outline-button">DISCOVER MORE <ArrowRight size={20} /></a>
        </div>
      </section>

      <section className="about-band" id="about">
        <div className="about-copy">
          <SectionTitle kicker="ABOUT US" title="BUILDING TOMORROW'S CHAMPIONS" />
          <p>
            Polis Racing is an academic motorsport project that brings together technology,
            design, and racing spirit. Our focus is a modern presentation for the team,
            the drivers, and the race car.
          </p>
          <a href="/about" className="outline-button light">LEARN MORE <ArrowRight size={20} /></a>
        </div>
        <div className="garage-panel" aria-label="Polis Racing pit stop" />
      </section>

      <section className="drivers-section">
        <SectionTitle kicker="OUR DRIVERS" title="MEET THE TEAM" center />
        <div className="driver-grid">
          {drivers.map((driver) => (
            <DriverCard key={driver.id} driver={driver} />
          ))}
        </div>
      </section>

      <CalendarStrip compact />

      <section className="car-band">
        <div>
          <SectionTitle kicker="OUR CAR" title="BUILT FOR PERFORMANCE" />
          <p>
            A Formula-style car with an aggressive profile, black-lime colors, and a clear
            Polis Racing identity in every detail.
          </p>
          <a href="/car" className="outline-button">DISCOVER THE CAR <ArrowRight size={20} /></a>
        </div>
      </section>
    </>
  );
}
