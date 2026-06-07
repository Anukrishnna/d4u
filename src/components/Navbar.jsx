import "./Navbar.css";
import { scrollToSection } from "../utils/scrollToSection";

function Navbar() {

  return (

    <header className="navbar">

      <div
        className="logo"
        onClick={() => scrollToSection("home")}
      >
        D4U
      </div>

      <nav>

        <button
          className="nav-link"
          onClick={() => scrollToSection("services")}
        >
          Services
        </button>

        <button
          className="nav-link"
          onClick={() => scrollToSection("process")}
        >
          Process
        </button>

        <button
          className="nav-link"
          onClick={() => scrollToSection("about")}
        >
          About
        </button>

        <button
          className="nav-link"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </button>

      </nav>

      <button
        className="audit-btn"
        onClick={() => scrollToSection("contact")}
      >
        Get Brand Audit
      </button>

    </header>

  );

}

export default Navbar;