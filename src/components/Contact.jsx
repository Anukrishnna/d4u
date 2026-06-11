import "./Contact.css";
import logo from "../assets/logo.png";

import {
  emailLink,
  whatsappLink
} from "../utils/contactInfo";

import {
  FaEnvelope,
  FaWhatsapp,
  FaInstagram
} from "react-icons/fa";

function Contact() {

  return (

    <section className="contact" id="contact">

      <div className="contact-heading">

        <div className="heading-line"></div>

        <div className="heading-box">

          CONTACT US

        </div>

        <div className="heading-line"></div>

      </div>

      <div className="contact-content">


        <h2>

          D4U DESIGNS

        </h2>

        <p className="location">

          Kollam, Kerala

        </p>

        <div className="contact-to">

        <p className="phone">

          Ph: +91 88484 70350

        </p>
        <span className="divider">|</span>
        <a
          href={emailLink()}
          className="contact-email"
        >
          
          d4ubranding@gmail.com
          

        </a>
        </div>

        <div className="contact-icons">

          <a
            href={emailLink()}
            className="mail-icon"
          >

            <FaEnvelope />

          </a>

          <span>|</span>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-icon"
          >

            <FaWhatsapp />

          </a>

          <span>|</span>

          <a
            href="https://www.instagram.com/d4u_designs"
            target="_blank"
            rel="noreferrer"
            className="instagram-icon"
          >

            <FaInstagram />

          </a>

        </div>

      </div>

    </section>

  );

}

export default Contact;