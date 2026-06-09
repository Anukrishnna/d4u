import "./Hero.css";
import { motion } from "framer-motion";
import { scrollToSection } from "../utils/scrollToSection";

function Hero({ setShowWorks }) {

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

    <section className="hero" id="home">

      <div className="hero-left">

        <div className="hero-tag">

          <span>● PACKAGING </span>

          <span>• BRANDING</span>

          <span>• DIGITAL GROWTH</span>

        </div>

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut"
          }}
        >

          WE DON'T DESIGN.

          <span>
            WE BUILD BRANDS
          </span>

          THAT SELL.

        </motion.h1>

        <p>

          FMCG-focused brand strategy,
          packaging and digital growth —
          engineered for shelf performance and
          market recall.

        </p>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => scrollToSection("contact")}
          >
            Get Your Brand Audit →
          </button>

          <button
            className="secondary-btn"
            onClick={handleViewWork}
          >
            View Work
          </button>

        </div>

      </div>

      <div className="hero-right">

        <div className="square square1"></div>

        <div className="square square2"></div>

        <div className="logo-big">
        <img src="logo.png"></img>
        </div>

      </div>

    </section>

  );

}

export default Hero;