import danjelPhoto from "../assets/danjel.jpeg";

export default function DriverCard({ driver }) {
  return (
    <article className="driver-card">
      <div className="driver-number">{driver.number}</div>
      <img
        className="driver-photo"
        src={driver.photo || danjelPhoto}
        alt={driver.name}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = danjelPhoto;
        }}
      />
      <div className="driver-info">
        <span className="driver-role">{driver.role || "Pilot"}</span>
        <h3>{driver.name}</h3>
        <span>{driver.age} years old {driver.nickname ? `· ${driver.nickname}` : ""}</span>
      </div>
    </article>
  );
}
