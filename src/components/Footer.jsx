import "./Footer.css";

import {
  whatsappLink,
  emailLink,
  EMAIL_ADDRESS
} from "../utils/contactInfo";

import { scrollToSection } from "../utils/scrollToSection";

import {
  FaInstagram,
  FaLinkedinIn,
  FaBehance,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa";

function Footer() {

  return (

    <footer>

      <div className="footer-top">

        <div className="footer-about">

          <img
            src="/logo.png"
            width={180}
            alt="D4U"
          />

          <p>

            We build brands that sell.
            Strategy, packaging and growth
            for ambitious FMCG companies.

          </p>

          <div className="socials">

            <a
              href="https://www.instagram.com/d4u_designs?igsh=amw5cDJ4bnpvYmxm"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              <FaBehance />
            </a>

          </div>

        </div>

        <div>

          <h4>SERVICES</h4>

          <ul>

            <li>Branding</li>

            <li>Packaging Design</li>

            <li>Social Media</li>

            <li>Rebranding</li>

          </ul>

        </div>

        <div>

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