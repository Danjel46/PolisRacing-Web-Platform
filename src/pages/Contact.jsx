import { Mail, MapPin, Phone } from "lucide-react";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Contact() {
  return (
    <section className="page-shell contact-page">
      <SectionTitle kicker="CONTACT" title="JOIN THE JOURNEY" />
      <div className="contact-layout">
        <form className="contact-form">
          <input placeholder="Your name" />
          <input type="email" placeholder="Your email" />
          <textarea placeholder="Message" rows="5" />
          <button type="button">SEND MESSAGE</button>
        </form>
        <div className="contact-info">
          <p><Mail /> hello@polisracing.test</p>
          <p><Phone /> +355 00 000 000</p>
          <p><MapPin /> Tirana Motorsport Campus</p>
        </div>
      </div>
    </section>
  );
}
