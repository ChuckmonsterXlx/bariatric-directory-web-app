import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Users, Heart, Target, Shield, Globe } from 'lucide-react';

const AboutPage = () => {
  const values = [
    { icon: Heart, title: "Compromiso con la Salud", description: "Dedicados a mejorar la calidad de vida de pacientes con obesidad y enfermedades metabólicas." },
    { icon: Shield, title: "Certificación y Calidad", description: "Garantizamos que todos nuestros profesionales cumplan con los más altos estándares de certificación." },
    { icon: Users, title: "Atención Multidisciplinaria", description: "Promovemos el trabajo en equipo entre diferentes especialidades para un tratamiento integral." },
    { icon: Globe, title: "Cobertura Nacional", description: "Conectamos pacientes con profesionales certificados en toda la República Mexicana." }
  ];

  const stats = [
    { number: "30", label: "Años del CMCOEM" },
    { number: "500+", label: "Profesionales Certificados" },
    { number: "32", label: "Estados Cubiertos" },
    { number: "10,000+", label: "Pacientes Beneficiados" }
  ];

  return (
    <>
      <Helmet>
        <title>Nosotros - CMCOEM</title>
        <meta name="description" content="Conoce la historia, misión y valores del Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas. Líderes en cirugía bariátrica en México." />
        <meta property="og:title" content="Nosotros - CMCOEM" />
        <meta property="og:description" content="Descubre la trayectoria y compromiso de CMCOEM con la excelencia en cirugía bariátrica y tratamiento de la obesidad en México." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center text-white space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">Nosotros</h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">Conoce la historia y misión del Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Quiénes Somos</h2>
                <p className="text-lg text-gray-600 leading-relaxed">El Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas (CMCOEM) es la organización líder en México dedicada a promover la excelencia en el tratamiento quirúrgico y médico de la obesidad y enfermedades metabólicas.</p>
                <p className="text-lg text-gray-600 leading-relaxed">Fundado con el compromiso de establecer los más altos estándares de calidad y seguridad en cirugía bariátrica, CMCOEM certifica y avala a profesionales de la salud especializados en el tratamiento integral de la obesidad.</p>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Award className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Certificación Oficial</h3>
                    <p className="text-gray-600">Reconocidos por las autoridades de salud mexicanas</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
                <img className="rounded-2xl shadow-2xl w-full h-96 object-cover" alt="Equipo médico de CMCOEM" src="https://images.unsplash.com/photo-1516841273335-e39b37888115" />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold text-blue-600">Presidente</div>
                  <div className="text-gray-600">Dr. Carlos Zerrweck</div>
                  <div className="text-gray-600">2025-2027</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Misión</h3>
                <p className="text-gray-600 leading-relaxed">Promover la excelencia en el tratamiento de la obesidad y enfermedades metabólicas a través de la certificación de profesionales, la educación continua y el establecimiento de estándares de calidad que garanticen la seguridad y eficacia de los tratamientos.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Visión</h3>
                <p className="text-gray-600 leading-relaxed">Ser la organización líder en México y Latinoamérica en el tratamiento de la obesidad y enfermedades metabólicas, reconocida por la calidad de nuestros profesionales certificados y nuestro compromiso con la innovación y la excelencia médica.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestros Valores</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">Los principios que guían nuestro trabajo y compromiso con la excelencia médica</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestro Impacto</h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">Cifras que reflejan nuestro compromiso con la excelencia y el crecimiento</p>
            </motion.div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div key={index} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestro Compromiso</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">Trabajamos incansablemente para mantener los más altos estándares de calidad y seguridad en el tratamiento de la obesidad y enfermedades metabólicas</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Cirujanos certificados</h3>
                <p className="text-gray-600">Evaluamos y certificamos a profesionales bajo los estándares más exigentes de la medicina bariátrica internacional.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Educación Continua</h3>
                <p className="text-gray-600">Ofrecemos programas de educación médica continua para mantener actualizados a nuestros profesionales certificados.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Atención Integral</h3>
                <p className="text-gray-600">Promovemos un enfoque multidisciplinario que incluye cirugía, nutrición, psicología y seguimiento a largo plazo.</p>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;