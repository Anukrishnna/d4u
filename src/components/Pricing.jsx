import "./Pricing.css";
import { quoteLink } from "../utils/contactInfo";

function Pricing() {

  const packages = [

    {
      title: "Brand Identity",
      price: "₹12,000+",
      desc: "Logo design, visual identity, brand guidelines and foundational assets."
    },

    {
      title: "Complete Branding",
      price: "₹35,000+",
      desc: "Comprehensive branding solutions including identity systems and packaging."
    },

    {
      title: "Social Media Management",
      price: "₹13,000 / month",
      desc: "Content planning, creative design and consistent brand communication."
    },

    {
      title: "Marketing & Content Packages",
      price: "₹20,000 / month",
      desc: "Content creation, campaigns and marketing assets designed for growth."
    },

    {
      title: "Branding + Marketing Launch Packages",
      price: "₹40,000+",
      desc: "Complete launch support combining branding, content and marketing."
    },

    {
      title: "Complete Brand Growth Solutions",
      price: "₹85,000+",
      desc: "End-to-end branding, marketing and consulting for scaling businesses."
    }

  ];

  return (

    <section className="pricing" id="pricing">

      <div className="pricing-heading">

        <div className="heading-line"></div>

        <div className="heading-box">

          PRICING

        </div>

        <div className="heading-line"></div>

      </div>


      <div className="pricing-grid">

        {

          packages.map((item, index) => (

            <div className="pricing-card" key={index}>

              <h3>

                {item.title}

              </h3>
              <p className="start">starting from</p>

              <span className="price">

                {item.price}

              </span>

              <p>

                {item.desc}

              </p>

            </div>

          ))

        }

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