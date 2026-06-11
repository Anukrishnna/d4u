import {
  FaEnvelope,
  FaWhatsapp,
  FaInstagram
} from "react-icons/fa";

import {
  emailLink,
  whatsappLink
} from "../utils/contactInfo";

import "./FloatingIcons.css";

function FloatingIcons() {
  return (
    <div className="floating-icons">

      <a href={emailLink()} className="mail-icon">
        <FaEnvelope />
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-icon"
      >
        <FaWhatsapp />
      </a>

      <a
        href="https://www.instagram.com/d4u_designs"
        target="_blank"
        rel="noreferrer"
        className="instagram-icon"
      >
        <FaInstagram />
      </a>

    </div>
  );
}

export default FloatingIcons;