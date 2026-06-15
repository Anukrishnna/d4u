import { useEffect,useState } from "react";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Clients from "./components/Clients";
import WhyChoose from "./components/WhyD4u";
import D4UCelebration from "./components/D4UCelebration";
import FloatingIcons from "./components/FloatingIcons";


function App() {

 const [showWorks, setShowWorks] = useState(false);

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
      <FloatingIcons />
      <Navbar />

      <main>

        <Hero />

        <About />

        <Services />

        <WhyChoose />

        <Process />

        <Clients  />

        <Pricing />

        <D4UCelebration />

        <Contact />

      </main>

      <Footer />
    </>
  );
}

export default App;