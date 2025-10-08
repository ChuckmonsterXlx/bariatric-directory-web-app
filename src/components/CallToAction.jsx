import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

const CallToAction = () => {
  return (
    <motion.div
      className='text-center space-y-4'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <p className='text-lg text-white max-w-lg mx-auto'>
        Listos para encontrar al especialista que cambiará tu vida.
      </p>
      <Button asChild size="lg">
        <Link to="/directorio">
          <Search className="mr-2 h-5 w-5" />
          Buscar ahora
        </Link>
      </Button>
    </motion.div>
  );
};

export default CallToAction;