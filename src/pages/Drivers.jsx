import DriverCard from "../components/DriverCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Drivers({ drivers }) {
  return (
    <section className="page-shell dark-page">
      <SectionTitle kicker="OUR DRIVERS" title="MEET THE FULL TEAM" center />
      <div className="driver-grid full">
        {drivers.map((driver) => (
          <DriverCard key={driver.id} driver={driver} />
        ))}
      </div>
    </section>
  );
}
