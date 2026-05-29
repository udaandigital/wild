import React, { useEffect, useState } from "react";
import { sliderService } from "../api/sliderService.js";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { API_CONFIG } from "../config.js";

const Slider = () => {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const data = await sliderService.getSliderImages();
        setSlides(data || []);
      } catch (err) {
        console.error("Error fetching slider images:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center bg-gray-100 rounded-xl shadow-md mx-2 sm:mx-4 my-4 aspect-[16/9] sm:aspect-[21/9] lg:aspect-[13334/3472]">
        <p className="text-gray-500">Loading slider...</p>
      </div>
    );
  }

  if (!slides.length) {
    return (
      <div className="flex items-center justify-center bg-gray-100 rounded-xl shadow-md mx-2 sm:mx-4 my-4 aspect-[16/9] sm:aspect-[21/9] lg:aspect-[13334/3472]">
        <p className="text-gray-500">No slider images available</p>
      </div>
    );
  }

  return (
    <div className="relative mx-2 sm:mx-4 my-4 rounded-xl shadow-lg overflow-hidden aspect-[16/9] sm:aspect-[21/9] lg:aspect-[13334/3472]">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={slides.length > 1}
        navigation={{
          nextEl: ".custom-swiper-button-next",
          prevEl: ".custom-swiper-button-prev",
        }}
        className="w-full h-full"
      >
        {slides.map((img) => (
          <SwiperSlide key={img.id}>
            <img
              src={`${API_CONFIG.BASE_URL}${img.url}`}
              alt="slider"
              className="w-full h-full object-contain object-center bg-black"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom arrows */}
      <button className="custom-swiper-button-prev absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border-2 border-white text-white bg-black/30 hover:bg-black/60 backdrop-blur-sm transition-all">
        ‹
      </button>
      <button className="custom-swiper-button-next absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border-2 border-white text-white bg-black/30 hover:bg-black/60 backdrop-blur-sm transition-all">
        ›
      </button>
    </div>
  );
};

export default Slider;