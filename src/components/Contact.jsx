import "./Contact.css";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import {
  whatsappLink,
  emailLink,
  EMAIL_ADDRESS
} from "../utils/contactInfo";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-left">

        <div className="section-tag">
          GET IN TOUCH
        </div>

        <h2>

          READY TO BUILD A

          <span>BRAND THAT SELLS?</span>

        </h2>

        <p>

          Most brands wait until it's broken.
          The smart ones call before launch.

        </p>

        <div className="contact-actions">

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="whatsapp-btn"
        >
            <FaWhatsapp />
            Chat on WhatsApp
        </a>

        <a
            href={emailLink()}
            className="email-btn"
        >
            <FaEnvelope />
            hello@d4ustudio.in
        </a>

        </div>

      </div>

      <form className="contact-form">

        <h3>
          Send Us A Brief
        </h3>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="text"
          placeholder="Business / Brand"
        />

        <input
          type="email"
          placeholder="Email Address"
        />

        <textarea
          placeholder="Tell us about your project..."
        />

        <button
            className="primary-btn"
            onClick={(e)=>{

            e.preventDefault();

            alert("Form Submitted");

            }}
            >

            Submit Inquiry

        </button>

      </form>

    </section>
  );
}

export default Contact;