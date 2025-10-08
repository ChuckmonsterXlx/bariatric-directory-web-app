import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ProfessionalTypeSelector from '@/components/register/ProfessionalTypeSelector';
import PersonalInfoStep from '@/components/register/PersonalInfoStep';
import CertificationsStep from '@/components/register/CertificationsStep';
import ServicesSelector from '@/components/register/ServicesSelector';
import LocationsStep from '@/components/register/LocationsStep';
import ContactStep from '@/components/register/ContactStep';
import ReviewStep from '@/components/register/ReviewStep';

const RegistrationForm = ({
  currentStep,
  formData,
  handleInputChange,
  handleServicesChange,
  handleLocationChange,
  addLocation,
  removeLocation,
  handleNext,
  handlePrevious,
  handleSubmit,
  setCurrentStep,
  setFormData,
}) => {

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ProfessionalTypeSelector value={formData.professionalType} onChange={(value) => handleInputChange('professionalType', value)} />;
      case 2:
        return <PersonalInfoStep formData={formData} handleInputChange={handleInputChange} />;
      case 3:
        return <CertificationsStep formData={formData} setFormData={setFormData} />;
      case 4:
        return <ServicesSelector professionalType={formData.professionalType} selected={formData.servicesOffered} onChange={handleServicesChange} />;
      case 5:
        return <LocationsStep formData={formData} handleLocationChange={handleLocationChange} addLocation={addLocation} removeLocation={removeLocation} />;
      case 6:
        return <ContactStep formData={formData} handleInputChange={handleInputChange} />;
      case 7:
        return <ReviewStep formData={formData} setCurrentStep={setCurrentStep} />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={currentStep}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl shadow-lg p-8"
    >
      {renderStep()}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          Anterior
        </Button>
        
        {currentStep < 7 ? (
          <Button onClick={handleNext}>
            Siguiente
          </Button>
        ) : (
          <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
            Enviar Solicitud
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default RegistrationForm;