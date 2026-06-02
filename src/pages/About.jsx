import SectionTitle from "../components/SectionTitle.jsx";

export default function About() {
  return (
    <section className="page-shell split-page">
      <div>
        <SectionTitle kicker="ABOUT US" title="POLIS RACING ACADEMY" />
        <p>
          Polis Racing Academy is a modern React application built around the team,
          the drivers, and the race car. The design uses a black-lime identity, real
          driver photos, and professional car imagery.
        </p>
        <p>
          The project includes routing, reusable components, state management, a contact form,
          data listing, driver CRUD, and LocalStorage persistence.
        </p>
      </div>
      <div className="angled-image" />
    </section>
  );
}
