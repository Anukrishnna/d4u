import { useState } from "react";
import "./Pricing.css";

function Pricing() {
  const [activeIndex, setActiveIndex] = useState(null);

  const packages = [
    {
      title: "Brand Identity",
      price: "₹12,000+",
      includes: [
        "Logo Design",
        "Color Palette",
        "Typography Selection",
        "Brand Guidelines",
        "Social Media Assets",
        "Mockups"
      ]
    },
    {
      title: "Complete Branding",
      price: "₹35,000+",
      includes: [
        "Full Brand Identity",
        "Brand Book",
        "Packaging Design",
        "Business Stationery",
        "Brand Strategy",
        "Marketing Direction"
      ]
    },
    {
      title: "Social Media Management",
      price: "₹13,000 / month",
      includes: [
        "Posts Creation",
        "Reels",
        "Content Planning",
        "Caption Writing",
        "Page Management"
      ]
    },
    {
      title: "Marketing Packages",
      price: "₹20,000 / month",
      includes: [
        "Content Shoot",
        "Ads Creatives",
        "Reels + Posts",
        "Social Media Handling"
      ]
    },
    {
      title: "Launch Package",
      price: "₹40,000+",
      includes: [
        "Brand Setup",
        "Launch Campaign",
        "Content Shoot",
        "Ad Setup"
      ]
    },
    {
      title: "Growth Solution",
      price: "₹85,000+",
      includes: [
        "Full Branding",
        "Ads Management",
        "Website Design",
        "SEO Setup",
        "Growth Strategy"
      ]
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

            <span className="price">{item.price}</span>

            <div className="includes">
              <h4>Includes</h4>
              <ul>
                {item.includes.map((inc, index) => (
                  <li key={index}>{inc}</li>
                ))}
              </ul>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Pricing;