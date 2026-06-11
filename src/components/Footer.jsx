import "./Footer.css";
import { scrollToSection } from "../utils/scrollToSection";

function Footer() {

  return (

    <footer >

      <div className="footer-top">

        <h2>

          BUILD. BRAND. GROW. 

        </h2>

        <p>

          Beyond design and marketing, we help brands make better business decisions through market insights, positioning and growth strategies. Every recommendation is focused on improving visibility, customer trust and long-term business growth.

        </p>

      </div>

      <div className="footer">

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
      </div>

    </footer>

  );

}

export default Footer;