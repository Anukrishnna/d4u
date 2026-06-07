import "./WorkViewer.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function WorkViewer({ work, close }) {

  if (!work) return null;

  return (

    <div className="viewer">

      <button
        className="close-btn"
        onClick={close}
      >
        ×
      </button>

      <div className="viewer-content">

        <h1>{work.title}</h1>

        <p>{work.description}</p>

        <Swiper
          modules={[
            Pagination,
            Navigation,
            Autoplay
          ]}
          slidesPerView={1}
          loop={true}
          speed={1000}
          navigation
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          className="viewer-swiper"
        >

          {work.images.map((image, index) => (

            <SwiperSlide key={index}>

              <img
                src={image}
                alt=""
              />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </div>

  );

}

export default WorkViewer;