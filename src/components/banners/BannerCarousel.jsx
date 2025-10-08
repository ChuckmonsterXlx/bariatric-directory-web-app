import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const bannerStyles = {
  main: "aspect-[3/1]",
  sidebar: "aspect-w-1 aspect-h-1",
  mobile: "aspect-[8/1]",
  featured: "aspect-[2/1]"
};

const variants = {
  enter: direction => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: direction => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
};

const BannerCarousel = ({ banners, onView, onClick, autoRotate, rotateInterval, type }) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const i = page % banners.length;
  
  const paginate = useCallback((newDirection) => {
    setPage(prev => [prev[0] + newDirection, newDirection]);
  }, []);

  const banner = banners[i];

  useEffect(() => {
    if (onView) {
      onView(banner);
    }
  }, [banner, onView]);

  useEffect(() => {
    if (autoRotate) {
      const interval = setInterval(() => {
        paginate(1);
      }, rotateInterval);
      return () => clearInterval(interval);
    }
  }, [autoRotate, rotateInterval, paginate]);

  const handleClick = () => {
    if (onClick) {
      onClick(banner);
    }
  };

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden shadow-lg group ${bannerStyles[type] || ''} cursor-pointer`}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute h-full w-full"
          onClick={handleClick}
        >
          <img
            className="h-full w-full object-cover"
            alt={banner.description}
           src="https://images.unsplash.com/photo-1511744184484-5e7777d2b106" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" onClick={handleClick}></div>
      <div className="absolute bottom-0 left-0 p-6 text-white" onClick={handleClick}>
        <h3 className="text-lg md:text-xl font-semibold opacity-90 drop-shadow-lg">{banner.title}</h3>
        <p className="text-sm md:text-base opacity-90 hidden md:block drop-shadow-md">{banner.description}</p>
      </div>

      <div className="absolute inset-y-0 left-0 flex items-center">
        <button onClick={() => paginate(-1)} className="p-2 m-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-colors focus:outline-none">
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center">
        <button onClick={() => paginate(1)} className="p-2 m-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-colors focus:outline-none">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(BannerCarousel);