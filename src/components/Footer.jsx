import "./Footer.css";
import { scrollToSection } from "../utils/scrollToSection";

function Footer() {

  return (

    <footer className="footer">

      <p>

        © 2026 D4U Designs. All rights reserved.

      </p>

      <div className="footer-links">

        <button
          onClick={() => scrollToSection("services")}
        >
          Services
        </button>

        <button
          onClick={() => scrollToSection("pricing")}
        >
          Pricing
        </button>

        <button
          onClick={() => scrollToSection("about")}
        >
          About
        </button>

        <button
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </button>

      </div>

    </footer>

  );

}

export default Footer;