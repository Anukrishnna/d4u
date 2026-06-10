import "./Clients.css";
import clientsImage from "../assets/clients.png";
import { motion } from "framer-motion";
import { scrollToSection } from "../utils/scrollToSection";

function Clients({setShowWorks}) {

  const handleViewWork = () => {

    setShowWorks(true);

    setTimeout(() => {

      document
        .getElementById("works")
        ?.scrollIntoView({
          behavior: "smooth"
        });

    }, 100);

  };

  return (

    <section className="clients" id="clients">

      <div className="clients-heading">

        <div className="heading-line"></div>

        <div className="heading-box">

          TRUSTED CLIENTS

        </div>

        <div className="heading-line"></div>

      </div>


      <div className="clients-text">

        <h2>
        
          25+ SUCCESSFUL PROJECTS DELIVERED

        </h2>


      </div>


      <div className="clients-image">

        <img
          src={clientsImage}
          alt="Clients"
          loading="lazy"
        />

      </div>

      {/* <div className="hero-buttons">

          

          <button
            className="primary-btn"
            onClick={handleViewWork}
          >
            View Work
          </button>

        </div> */}

    </section>

  );

}

export default Clients;