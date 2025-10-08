import React from 'react';
import { motion } from 'framer-motion';

const WelcomeMessage = () => {
  return (
    <motion.h1
      className='text-4xl md:text-5xl font-bold text-white max-w-2xl mx-auto'
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      Bienvenido al Directorio Oficial <span className='text-purple-300'>CMCOEM</span>
    </motion.h1>
  );
};

export default WelcomeMessage;