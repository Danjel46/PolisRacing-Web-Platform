export default function SectionTitle({ kicker, title, center = false }) {
  return (
    <div className={`section-title ${center ? "center" : ""}`}>
      <p>{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}
