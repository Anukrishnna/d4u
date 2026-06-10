import "./Services.css";
import { services } from "../data/data";

function Services() {

  return (

    <section className="services" id="services">

      {/* Heading */}

      <div className="services-heading">

        <div className="heading-line"></div>

        <div className="heading-box">
          SERVICES
        </div>

        <div className="heading-line"></div>

      </div>


      {/* Cards */}

      <div className="service-grid">

        {

          services.map((service,index)=>(

            <div className="service-card" key={index}>

              <h3>

                {service.title}

              </h3>

              <ul>

                {

                  service.items.map((item,i)=>(

                    <li key={i}>

                      • {item}

                    </li>

                  ))

                }

              </ul>

            </div>

          ))

        }

      </div>


      {/* Bottom Text */}

      <div className="services-bottom">

        <h2>

          BUSINESS GROWTH CONSULTING

        </h2>

        <p>

          Beyond design and marketing, we help brands make better business decisions through market insights, positioning and growth strategies. Every recommendation is focused on improving visibility, customer trust and long-term business growth.

        </p>

      </div>

    </section>

  );

}

export default Services;