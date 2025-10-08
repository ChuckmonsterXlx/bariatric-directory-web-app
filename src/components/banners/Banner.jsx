import React from 'react';
import { motion } from 'framer-motion';

const Banner = ({ banner, type }) => {
  const bannerStyles = {
    main: "aspect-[3/1]",
    sidebar: "aspect-w-1 aspect-h-1",
    mobile: "aspect-[8/1]",
    featured: "aspect-[2/1]"
  };

  if (!banner) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative w-full rounded-2xl overflow-hidden shadow-lg group ${bannerStyles[type] || ''}`}
    >
      <img 
        class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        alt={banner.description}
       src="https://images.unsplash.com/photo-1597096337857-1de36e3ae34b" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white">
        <h3 className="text-xl md:text-2xl font-bold">{banner.title}</h3>
        <p className="text-sm md:text-base opacity-90 hidden md:block">{banner.description}</p>
      </div>
    </motion.div>
  );
};

export default Banner;