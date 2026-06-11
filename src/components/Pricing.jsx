import { useState } from "react";
import "./Pricing.css";
import { quoteLink } from "../utils/contactInfo";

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
      ],
      bestFor: ""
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
      ],
      bestFor: "FMCG brands, cafés, restaurants, product launches."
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
      ],
      bestFor: "Businesses wanting a consistent online presence."
    },
    {
      title: "Marketing Packages",
      price: "₹20,000 / month",
      includes: [
        "Content Shoot",
        "Ads Creatives",
        "Reels + Posts",
        "Social Media Handling"
      ],
      bestFor: "Cafés, restaurants, FMCG brands, local businesses."
    },
    {
      title: "Launch Package",
      price: "₹40,000+",
      includes: [
        "Brand Setup",
        "Launch Campaign",
        "Content Shoot",
        "Ad Setup"
      ],
      bestFor: "New cafés, restaurants, startups, FMCG launches."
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
      ],
      bestFor: "Businesses looking to scale aggressively."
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
      Social Media Poster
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