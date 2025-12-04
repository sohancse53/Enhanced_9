import React from 'react';
import { motion } from 'framer-motion';
import { FaTags } from 'react-icons/fa';

const Promo = () => {
const offers = [
  { id: 1, title: "50% Off FPS Games!", description: "Limited time offer on select titles." },
  { id: 2, title: "Free Skins in Battle Royale", description: "Subscribe to our newsletter." },
  { id: 3, title: "New RPG Released", description: "Explore epic adventures now!" },
  { id: 4, title: "MOBA Tournament Entry", description: "Register now and compete with pros." },


];

  return (
   <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.2 }}
  className="bg-white py-16 px-4 md:px-20"
>
  <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
    Promotions & Offers
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {offers.map(offer => (
      <motion.div
        key={offer.id}
        whileHover={{ scale: 1.03 }}
        className=" bg-pink-50 shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300"
      >
        <FaTags className="text-5xl text-pink-500 mr-4" />
        <div>
          <h3 className="text-xl font-bold">{offer.title}</h3>
          <p className="text-gray-700">{offer.description}</p>
        </div>
      </motion.div>
    ))}
  </div>
</motion.section>
  );
};

export default Promo;
