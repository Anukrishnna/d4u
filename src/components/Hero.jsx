
import "./Hero.css";
import { motion } from "framer-motion";
import { scrollToSection } from "../utils/scrollToSection";

function Hero() {

  return (

    <section className="hero" id="home">

      <motion.div
        className="hero-box"
        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{duration:1}}
      >

        <span>BRANDING</span>

        <span>|</span>

        <span>DIGITAL MARKETING</span>

        <span>|</span>

        <span>CONSULTING</span>

        <span>|</span>

        <span>3D</span>

      </motion.div>

      <button
        className="primary-btn"
        onClick={()=>scrollToSection("contact")}
      >

        Get Your Brand Audit →

      </button>

    </section>

  );

}

export default Hero;

