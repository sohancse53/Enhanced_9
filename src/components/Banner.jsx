import React from "react";
import gamebanner1 from "../assets/gamebanner1.jpg";
import gamebanner2 from "../assets/gamebanner2.jpg";
import gamebanner3 from "../assets/gamebanner3.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { cubicBezier, motion } from "motion/react";
import { Link } from "react-router";

const Banner = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -20,
      }}
      whileInView={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
      className="relative "
    >
      <Swiper
        autoplay={true}
        navigation={true}
        pagination={true}
        modules={[Navigation, Pagination, Autoplay]}
      >
        <SwiperSlide>
          <img
            className="w-full h-[300px] md:h-[400px] lg:h-[700px] object-center"
            src={gamebanner1}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full h-[300px] md:h-[400px] lg:h-[700px] object-center"
            src={gamebanner2}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="w-full h-[300px] md:h-[400px] lg:h-[700px] object-center"
            src={gamebanner3}
            alt=""
          />
        </SwiperSlide>
      </Swiper>

      <div className="absolute text-white inset-0 z-10 h-full flex flex-col justify-center items-center pointer-events-none bg-black/50 ">
        <div className="pointer-events-auto text-center space-y-2 px-20">
          <h1 className="text-xl md:text-4xl uppercase font-bold">Level up your journey with Gamify.</h1>
          <p className="text-sm">
            Browse top-rated titles, explore game worlds.
          </p>
          <Link to="/gamegallery" className="btn btn-outline ">explore more</Link >
        </div>
      </div>

      
    </motion.div>
  );
};

export default Banner;
