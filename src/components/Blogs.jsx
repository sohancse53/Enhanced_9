import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaPenFancy } from "react-icons/fa";
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';
import "swiper/css";

import 'swiper/css/effect-coverflow';
import { EffectCoverflow, Pagination, Scrollbar } from 'swiper/modules';

const Blogs = ({ games }) => {
  const [blogs, setBlogs] = useState(games);

  // console.log(blogs);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white py-16 px-4 md:px-20"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
        Game Updates & News
      </h2>

      <Swiper
            effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={2}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow]}
        className="mySwiper"
        
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-20 shadow-lg h-80 rounded-xl"
            >
             
                <div className="">
                  <FaPenFancy className="text-4xl mb-3 mx-auto text-yellow-500" />
                  <h3 className="text-sm sm:text-xl font-bold ">{blog.title}</h3>
                  <p className="text-sm">{blog.news}</p>
                </div>
          
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.section>
  );
};

export default Blogs;
