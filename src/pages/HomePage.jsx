import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stethoscope } from 'lucide-react';
import SearchBar from '@/components/directory/SearchBar';
import { whyChooseUsFeatures } from '@/config/features';
import { Button } from '@/components/ui/button'; // Import the Button component

const HomePage = () => {

  const featureCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      },
    }),
  };
  
  const allSpecialties = ["Cirujano Bariátrico", "Nutrióloga Bariátrica", "Psicólogo de la Obesidad"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative bg-gray-50 dark:bg-gray-900 pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-10 dark:opacity-20"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 shadow-sm"
            >
              Directorio Oficial del CMCOEM
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight"
            >
              Encuentra a tu Especialista <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Bariátrico Certificado</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
              className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300"
            >
              Conecta con cirujanos, nutriólogos y psicólogos especializados y certificados en toda la República Mexicana.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            className="mt-16 max-w-4xl mx-auto"
          >
            <SearchBar isHomePage={true} specialties={allSpecialties} />
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              ¿Por qué elegir nuestro directorio?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Conectamos pacientes con los mejores especialistas en cirugía bariátrica, garantizando confianza y seguridad.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUsFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-2xl border border-gray-200 dark:border-gray-700/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={featureCardVariants}
              >
                <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-base flex-grow">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Stethoscope className="mx-auto h-12 w-12 text-blue-500" />
          <h2 className="mt-6 text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
            ¿Eres un profesional de la salud?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Únete a nuestro directorio de especialistas certificados y aumenta tu visibilidad. Forma parte de la comunidad de élite en cirugía bariátrica de México.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
              <Link to="/registro">
                Regístrate ahora
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;