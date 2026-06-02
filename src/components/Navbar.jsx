import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  ["HOME", "/"],
  ["ABOUT", "/about"],
  ["PILOTET", "/drivers"],
  ["CALENDAR", "/calendar"],
  ["CAR", "/car"],
  ["CONTACT", "/contact"],
  ["ADMIN", "/admin"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <NavLink to="/" className="brand-link" aria-label="Polis Racing home" onClick={closeMenu}>
        <Logo />
      </NavLink>

      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Main navigation">
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} onClick={closeMenu}>
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/drivers" className="join-button" onClick={closeMenu}>
        MEET THE TEAM
      </NavLink>
    </header>
  );
}
