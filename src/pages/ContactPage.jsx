import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { WhatsAppIcon } from '@/components/icons/SocialIcons';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general'
  });

  const contactInfo = [
    { icon: Mail, title: "Correo Electrónico", details: "info@cmcoem.org.mx", description: "Respuesta en 24-48 horas" },
    { icon: Phone, title: "Teléfono", details: "+52 55 1234 5678", description: "Lunes a Viernes 9:00 - 18:00" },
    { icon: MapPin, title: "Oficinas", details: "Ciudad de México, México", description: "Cita previa requerida" },
    { icon: Clock, title: "Horarios", details: "Lun - Vie: 9:00 - 18:00", description: "Sáb: 9:00 - 14:00" }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo prompt! 🚀"
    });
  };
  
  const handleWhatsAppClick = () => {
    const phone = "5215512345678";
    const message = "Hola, me gustaría obtener más información sobre CMCOEM.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Helmet>
        <title>Contacto - CMCOEM</title>
        <meta name="description" content="Contacta con CMCOEM para consultas sobre certificación, registro de profesionales o información sobre cirugía bariátrica en México." />
        <meta property="og:title" content="Contacto - CMCOEM" />
        <meta property="og:description" content="Ponte en contacto con el Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas para resolver tus dudas." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center text-white space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">Contacto</h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">Estamos aquí para ayudarte. Contáctanos para cualquier consulta sobre nuestros servicios</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center space-y-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <info.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{info.title}</h3>
                  <p className="text-lg font-medium text-blue-600">{info.details}</p>
                  <p className="text-gray-600">{info.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Envíanos un Mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo *</label>
                      <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Tu nombre completo" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico *</label>
                      <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="tu@email.com" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Consulta</label>
                    <select value={formData.type} onChange={(e) => handleInputChange('type', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="general">Consulta General</option>
                      <option value="registration">Registro de Profesional</option>
                      <option value="certification">Certificación</option>
                      <option value="technical">Soporte Técnico</option>
                      <option value="partnership">Alianzas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asunto *</label>
                    <input type="text" value={formData.subject} onChange={(e) => handleInputChange('subject', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Asunto de tu mensaje" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje *</label>
                    <textarea value={formData.message} onChange={(e) => handleInputChange('message', e.target.value)} rows={6} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Escribe tu mensaje aquí..." required />
                  </div>
                  <Button type="submit" className="w-full py-3 text-lg">
                    <Send className="mr-2 h-5 w-5" />
                    Enviar Mensaje
                  </Button>
                </form>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Nuestra Ubicación</h3>
                  <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <MapPin className="h-12 w-12 mx-auto mb-2" />
                      <p>Mapa interactivo próximamente</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center space-x-3"><MapPin className="h-5 w-5 text-blue-600" /><span className="text-gray-700">Ciudad de México, México</span></div>
                    <div className="flex items-center space-x-3"><Phone className="h-5 w-5 text-blue-600" /><span className="text-gray-700">+52 55 1234 5678</span></div>
                    <div className="flex items-center space-x-3"><Mail className="h-5 w-5 text-blue-600" /><span className="text-gray-700">info@cmcoem.org.mx</span></div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white">
                  <div className="flex items-center space-x-4 mb-4"><WhatsAppIcon className="h-8 w-8" /><h3 className="text-2xl font-bold">WhatsApp</h3></div>
                  <p className="mb-6">¿Necesitas ayuda inmediata? Contáctanos por WhatsApp para una respuesta rápida.</p>
                  <Button variant="outline" className="bg-white text-green-600 hover:bg-gray-100 border-white" onClick={handleWhatsAppClick}>
                    <WhatsAppIcon className="mr-2 h-4 w-4" />
                    Abrir WhatsApp
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;