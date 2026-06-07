import "./Works.css";
import { works } from "../data/data";
import { useState } from "react";
import WorkViewer from "./WorkViewer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Works() {

  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section className="works" id="works">

      <div className="section-label">
        OUR WORK
      </div>

      <h2>
        WORK THAT
        <span>DRIVES RESULTS.</span>
      </h2>

      <div className="works-grid">

        {works.map((work, index) => (

          <div
            className="work-card"
            key={index}
            onClick={() => setSelectedWork(work)}
          >

            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              loop={true}
              speed={1000}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              className="work-swiper"
            >

              {work.images.map((image, i) => (

                <SwiperSlide key={i}>
                  <img
                    src={image}
                    alt={work.title}
                  />
                </SwiperSlide>

              ))}

            </Swiper>

            <div className="work-overlay">

              <h3>{work.title}</h3>

              <span>View Project →</span>

            </div>

          </div>

        ))}

      </div>

      <WorkViewer
        work={selectedWork}
        close={() => setSelectedWork(null)}
      />

    </section>
  );
}

export default Works;