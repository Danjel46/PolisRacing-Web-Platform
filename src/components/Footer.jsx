import { Send } from "lucide-react";
import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <Logo />
      <div>
        <h3>QUICK LINKS</h3>
        <p>HOME<br />ABOUT<br />PILOTET<br />CALENDAR<br />CAR<br />CONTACT</p>
      </div>
      <form className="newsletter">
        <h3>JOIN THE JOURNEY</h3>
        <p>Get the latest updates from Polis Racing.</p>
        <label>
          <input type="email" placeholder="Your email" />
          <button aria-label="Subscribe"><Send size={18} /></button>
        </label>
      </form>
      <small>&copy; 2025 Polis Racing. All rights reserved.</small>
    </footer>
  );
}
