import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <div className="heading-line"></div>

        <div className="heading-box">
          WHO WE ARE
        </div>

        <div className="heading-line"></div>
      </div>

      <div className="about-content">
        <p>
          D4U Designs is a creative branding and marketing consultancy based in
          Kollam, Kerala, helping businesses build memorable brands, attract
          customers, and grow with confidence.

          We specialize in FMCG brands, cafés, restaurants, startups, and local
          businesses, providing end-to-end solutions that combine branding,
          content creation, digital marketing, and business strategy.
        </p>

        <div className="about-highlight">
          Build brands that look better, communicate better, and perform better.
        </div>
      </div>
    </section>
  );
}

export default About;