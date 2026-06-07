import { useEffect } from "react";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import About from "./components/About";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Works from "./components/Works";


function App() {

useEffect(() => {

  const lenis = new Lenis({
    duration:1.2,
    smoothWheel:true,
  });

  let rafId;

  function raf(time){

    lenis.raf(time);

    rafId=requestAnimationFrame(raf);

  }

  rafId=requestAnimationFrame(raf);

  return ()=>{

    cancelAnimationFrame(rafId);

    lenis.destroy();

  };

},[]);

  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <Marquee />

        <Services />

        <Works />

        <About />

        <Process />

        <Pricing />

        <Contact />

      </main>

      <Footer />
    </>
  );
}

export default App;