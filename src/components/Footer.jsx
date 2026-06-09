import "./Footer.css";

import {
  whatsappLink,
  emailLink,
  EMAIL_ADDRESS
} from "../utils/contactInfo";

import { scrollToSection } from "../utils/scrollToSection";

import {
  FaInstagram,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa";

function Footer() {
  return (
    <footer>

      <div className="footer-top">

        {/* LEFT */}

        <div className="footer-about">

          <img
            src="/logo.png"
            alt="D4U"
            className="footer-logo"
          />

          <div className="footer-address">

            <p>Kollam, Kerala, PIN: 691516</p>

            <p>Ph: 88484 70350</p>

            <p>d4ubranding@gmail.com</p>

          </div>

        </div>


        {/* SERVICES */}

        <div className="footer-column">

          <h4>SERVICES</h4>

          <ul>

            <li>Branding</li>

            <li>Packaging Design</li>

            <li>Social Media</li>

            <li>Rebranding</li>

          </ul>

        </div>


        {/* CONTACT */}

        <div className="footer-column">

          <h4>CONTACT</h4>

          <ul className="footer-contact">

            <li>

              <a href={emailLink()}>

                <FaEnvelope />

                {EMAIL_ADDRESS}

              </a>

            </li>

            <li>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >

                <FaWhatsapp />

                WhatsApp

              </a>

            </li>

            <li>

              <a
                href="https://www.instagram.com/d4u_designs?igsh=amw5cDJ4bnpvYmxm"
                target="_blank"
                rel="noreferrer"
              >

                <FaInstagram />

                Instagram

              </a>

            </li>

            <li>

              <button
                id="start"
                onClick={() => scrollToSection("contact")}
              >

                Start a Project →

              </button>

            </li>

          </ul>

        </div>

      </div>


      <div className="footer-bottom">

        <p>

          ©2026 D4U Studio. All rights reserved.

        </p>

        <div className="footer-links">

          <button
            onClick={() => scrollToSection("services")}
          >
            Services
          </button>

          <button
            onClick={() => scrollToSection("process")}
          >
            Process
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