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
            {EMAIL_ADDRESS}
          </a>

        </div>

      </div>


      <form
        className="contact-form"
        action="https://formsubmit.co/d4ubranding@gmail.com"
        method="POST"
      >

        <h3>
          Send Us A Brief
        </h3>

        {/* Hidden settings */}

        <input
          type="hidden"
          name="_captcha"
          value="false"
        />

        <input
          type="hidden"
          name="_subject"
          value="New Inquiry from D4U Website"
        />

        <input
          type="hidden"
          name="_template"
          value="table"
        />

        {/* After submit redirect */}
        <input
          type="hidden"
          name="_next"
          value="https://d4u-coral.vercel.app/"
        />


        <input
          type="text"
          name="Name"
          placeholder="Your Name"
          required
        />

        <input
          type="text"
          name="Business"
          placeholder="Business / Brand"
        />

        <input
          type="email"
          name="Email"
          placeholder="Email Address"
          required
        />

        <textarea
          name="Project Details"
          placeholder="Tell us about your project..."
          rows="5"
          required
        />

        <button
          type="submit"
          className="primary-btn"
        >
          Submit Inquiry →
        </button>

      </form>

    </section>
  );
}

export default Contact;