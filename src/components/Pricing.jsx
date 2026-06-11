import { useState } from "react";
import "./Pricing.css";
import { quoteLink } from "../utils/contactInfo";

function Pricing() {
  const [activeIndex, setActiveIndex] = useState(null);

const packages = [
  {
    title: "STARTER BRAND PACKAGE",
    price: "₹12,000",
    includes: [
      "Logo Design",
      "Color Palette",
      "Typography Selection",
      "Basic Brand Guidelines",
      "3 Mockups",
      "Social Media Profile Setup Assets"
    ],
    bestFor: "Small businesses, startups, local shops."
  },

  {
    title: "BRAND IDENTITY PACKAGE",
    price: "₹25,000",
    includes: [
      "Everything in Starter Package",
      "Brand Strategy",
      "Brand Book",
      "Stationery Design",
      "Social Media Kit",
      "Menu Design / Packaging Design",
      "Brand Consultation",
      "Social Media Management",
      "8 Posts",
      "2 Reels"
    ],
    bestFor: "Cafes, FMCG brands, restaurants."
  },

  {
    title: "COMPLETE BRANDING PACKAGE",
    price: "₹35,000",
    includes: [
      "Everything in Brand Identity Package",
      "Advanced Packaging Design",
      "Brand Pattern System",
      "Marketing Direction",
      "Launch Strategy",
      "Website Wireframe",
      "Premium Mockups"
    ],
    bestFor: "Serious brands planning long-term growth."
  },

  {
    title: "DIGITAL GROWTH PACKAGE",
    price: "₹20,000 / month",
    includes: [
      "Social Media Management",
      "8 Posts",
      "4 Reels",
      "Content Planning",
      "Caption Writing",
      "Ad Creatives",
      "Monthly Report",
      "Ads Budget Separate"
    ],
    bestFor: "Existing businesses wanting growth."
  },

  {
    title: "LAUNCH & GROWTH PACKAGE",
    price: "₹45,000+",
    includes: [
      "Brand Identity Package",
      "Influencer Collaboration",
      "Instagram Setup",
      "Facebook Setup",
      "Google Business Profile Setup",
      "SEO Setup",
      "6 Posts",
      "4 Reels",
      "Content Shoot",
      "Ad Creatives",
      "Meta Ads Setup",
      "Google Ads Setup",
      "Launch Campaign Support",
      "Ads Budget Separate"
    ],
    bestFor: "New Cafes, Restaurants, FMCG Brands."
  },

  {
    title: "GROWTH PARTNER PROGRAM",
    price: "₹85,000+",
    includes: [
      "Complete Branding",
      "Website Design",
      "Meta Ads",
      "Google Ads",
      "SEO",
      "Social Media Management",
      "Content Production",
      "Influencer Collaboration",
      "Business Consulting",
      "Monthly Strategy Meetings"
    ],
    bestFor: "Businesses looking to scale aggressively."
  },

  {
    title: "BUSINESS WEBSITE PACKAGE",
    price: "₹18,000+",
    includes: [
      "Responsive Website",
      "Contact Form",
      "WhatsApp Integration",
      "Basic SEO",
      "Hosting Guidance"
    ],
    bestFor: "Businesses needing a professional online presence."
  }
];

  const handleToggle = (index) => {
    if (window.innerWidth <= 768) {
      setActiveIndex(activeIndex === index ? null : index);
    }
  };

  return (
    <section className="pricing">

      <div className="pricing-heading">
        <div className="heading-line"></div>
        <div className="heading-box">PRICING</div>
        <div className="heading-line"></div>
      </div>

      <div className="pricing-grid">

        {packages.map((item, i) => (
          <div
            className={`pricing-card ${activeIndex === i ? "open" : ""}`}
            key={i}
            onClick={() => handleToggle(i)}
          >

            <h3>{item.title}</h3>
             <p className="start">Starting from</p>

            <p className="price">{item.price}</p>

            <div className="includes">
              <h4>Includes</h4>

              <ul>
                {item.includes.map((inc, index) => (
                  <li key={index}>{inc}</li>
                ))}

                {item.bestFor && (
                  <li className="best-for">
                    Best for: {item.bestFor}
                  </li>
                )}
              </ul>
              </div>
            </div>
            ))}
            </div>



<div className="other-services">

  
  <div className="quick-title">
    OTHER SERVICES
  </div>
<div className="quick-strip">


  <div className="quick-service">

    <span>
      Logo Design
    </span>

    <strong>
      ₹6,000
    </strong>

  </div>

  <div className="strip-divider">
    |
  </div>

  <div className="quick-service">

    <span>
      Poster Design
    </span>

    <strong>
      ₹450
    </strong>

  </div>
</div>
<div className="custom-pack">Custom Package design : Starting from
  <span>  ₹1500</span>
</div>
</div>


      <div className="pricing-bottom">

        <p>

          Every project is customized based on business goals, scope and requirements.

        </p>
        <a
  href={quoteLink()}
  target="_blank"
  rel="noreferrer"
  className="quote-btn"
>

  Get Your Quote →

</a>

      </div>

    </section>

  );

}

export default Pricing;