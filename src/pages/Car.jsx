import { Gauge, ShieldCheck, Zap } from "lucide-react";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Car() {
  return (
    <section className="page-shell car-page">
      <SectionTitle kicker="OUR CAR" title="BUILT FOR PERFORMANCE" />
      <p className="wide-copy">
        The Polis Racing car is presented with a full profile, black paint, lime details, and
        an aggressive look inspired by Formula racing.
      </p>
      <div className="spec-grid">
        <article><Zap /><h3>Acceleration</h3><p>Fast setup for launch control and maximum reaction.</p></article>
        <article><Gauge /><h3>Telemetry</h3><p>Performance data for every lap and every sector.</p></article>
        <article><ShieldCheck /><h3>Safety</h3><p>Modern safety systems and stable control.</p></article>
      </div>
    </section>
  );
}
