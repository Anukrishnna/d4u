import "./Process.css";
import { useState } from "react";

function Process() {

  const processSteps = [

    {
      title: "DISCOVER",
      desc: "Understanding your business, audience, competitors and goals to uncover opportunities for growth."
    },

    {
      title: "DEFINE",
      desc: "Creating a clear strategy, positioning and roadmap that aligns with your business objectives."
    },

    {
      title: "DESIGN",
      desc: "Building impactful identities, packaging and communication systems that connect with customers."
    },

    {
      title: "DEVELOP",
      desc: "Producing content, campaigns and digital assets that strengthen your brand presence."
    },

    {
      title: "DEPLOY",
      desc: "Launching, optimizing and scaling through continuous improvements and performance analysis."
    }

  ];

  const [active, setActive] = useState(0);

  return (

    <section className="process" id="process">

      <div className="process-heading">

        <div className="heading-line"></div>

        <div className="heading-box">

          OUR PROCESS

        </div>

        <div className="heading-line"></div>

      </div>


      <div className="process-box">

        {

          processSteps.map((step, index) => (

            <div className="process-group" key={index}>

              <div

                className={`process-item ${active === index ? "active" : ""}`}

                onMouseEnter={() => setActive(index)}

              >

                {step.title}

              </div>

              {

                index !== processSteps.length - 1 &&

                <span className="process-divider">

                  |

                </span>

              }

            </div>

          ))

        }

      </div>


      <div className="process-description">

        <p>

          {processSteps[active].desc}

        </p>

      </div>

    </section>

  );

}

export default Process;