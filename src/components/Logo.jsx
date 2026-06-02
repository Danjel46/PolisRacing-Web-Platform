import polisLogo from "../assets/polis-logo.png";

export default function Logo() {
  return (
    <div className="logo">
      <img className="logo-image" src={polisLogo} alt="Polis Racing logo" />
      <span className="logo-text">
        <strong>POLIS</strong>
        <em>RACING</em>
      </span>
    </div>
  );
}
