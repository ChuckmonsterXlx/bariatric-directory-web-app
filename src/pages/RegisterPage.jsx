import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Shield, Briefcase, MapPin, Phone, Eye, Type } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import RegistrationProgress from '@/components/register/RegistrationProgress';
import RegistrationForm from '@/components/register/RegistrationForm';

const RegisterPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    professionalType: '',
    firstName: '',
    lastName: '',
    email: '',
    biography: '',
    profilePhoto: null,
    professionalLicense: '',
    specialtyLicense: '',
    cmcoemCertification: '',
    is_cmcoem_member: false,
    cmcoem_member_id: null,
    cmcoem_member_verified: false,
    cmcoem_member_since: null,
    membership_tier: null,
    yearsExperience: '',
    patientsAttended: '',
    servicesOffered: [],
    locations: [{ name: '', address: '', phone: '', hours: '' }],
    whatsapp: '',
    website: '',
    instagram: '',
    facebook: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  });

  const steps = [
    { number: 1, title: 'Tipo', icon: Type },
    { number: 2, title: 'Personal', icon: User },
    { number: 3, title: 'Certificaciones', icon: Shield },
    { number: 4, title: 'Servicios', icon: Briefcase },
    { number: 5, title: 'Ubicaciones', icon: MapPin },
    { number: 6, title: 'Contacto', icon: Phone },
    { number: 7, title: 'Revisar', icon: Eye },
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleServicesChange = (newServices) => {
    setFormData((prev) => ({ ...prev, servicesOffered: newServices }));
  };

  const handleLocationChange = (index, field, value) => {
    const newLocations = [...formData.locations];
    newLocations[index][field] = value;
    setFormData(prev => ({ ...prev, locations: newLocations }));
  };

  const addLocation = () => {
    setFormData(prev => ({
      ...prev,
      locations: [...prev.locations, { name: '', address: '', phone: '', hours: '' }]
    }));
  };

  const removeLocation = (index) => {
    if (formData.locations.length > 1) {
      const newLocations = formData.locations.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, locations: newLocations }));
    } else {
      toast({
        title: "No se puede eliminar",
        description: "Debe haber al menos una ubicación.",
        variant: "destructive"
      });
    }
  };

  const handleNext = () => currentStep < steps.length && setCurrentStep(currentStep + 1);
  const handlePrevious = () => currentStep > 1 && setCurrentStep(currentStep - 1);

  const handleSubmit = () => {
    toast({
      title: "✅ ¡Solicitud Enviada!",
      description: "Hemos recibido tu información. Será revisada por el equipo de CMCOEM."
    });
  };

  return (
    <>
      <Helmet>
        <title>Registro de Profesionales - CMCOEM</title>
        <meta name="description" content="Regístrate como profesional certificado en el directorio oficial de CMCOEM. Conecta con pacientes que necesitan tu experiencia." />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Registro de Profesionales
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Únete al directorio oficial de CMCOEM y conecta con pacientes que necesitan tu experiencia.
            </p>
          </motion.div>

          <RegistrationProgress steps={steps} currentStep={currentStep} />

          <RegistrationForm
            currentStep={currentStep}
            formData={formData}
            setFormData={setFormData}
            handleInputChange={handleInputChange}
            handleServicesChange={handleServicesChange}
            handleLocationChange={handleLocationChange}
            addLocation={addLocation}
            removeLocation={removeLocation}
            handleNext={handleNext}
            handlePrevious={handlePrevious}
            handleSubmit={handleSubmit}
            setCurrentStep={setCurrentStep}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6"
          >
            <h3 className="font-semibold text-blue-900 mb-2">Proceso de Aprobación</h3>
            <p className="text-blue-800 text-sm">
              Una vez enviada tu solicitud, nuestro equipo revisará tu información y documentos. El proceso de aprobación toma entre 3-5 días hábiles. Te notificaremos por correo electrónico sobre el estado de tu solicitud.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;