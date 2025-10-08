import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useCompany } from '@/contexts/CompanyContext';

import BasicInfoStep from '@/components/company/wizard/BasicInfoStep';
import StaffStep from '@/components/company/wizard/StaffStep';
import ServicesStep from '@/components/company/wizard/ServicesStep';
import LocationsStep from '@/components/company/wizard/LocationsStep';

const steps = ['Info Básica', 'Equipo', 'Servicios', 'Ubicaciones'];

const CreateCompanyWizard = ({ professionalId, initialData, onSave, onCancel }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    company_name: '',
    company_type: 'clinica',
    description: '',
    staff: [],
    services: [],
    locations: [{ name: '', phone: '', address: '', hours: '' }],
    ...initialData
  });
  const navigate = useNavigate();
  const { createCompany, updateCompany } = useCompany();
  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setFormData({ 
        ...initialData,
        locations: initialData.locations?.length > 0 ? initialData.locations : [{ name: '', phone: '', address: '', hours: '' }]
      });
    }
  }, [initialData]);

  const nextStep = () => setStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));
  
  const handleSubmit = () => {
    if (isEditing) {
      updateCompany(formData);
      if (onSave) onSave(formData);
    } else {
      const newCompany = createCompany({ ...formData, owner_professional_id: professionalId });
      if (onSave) {
        onSave(newCompany);
      } else {
        navigate('/mi-empresa/gestionar');
      }
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1: return <BasicInfoStep formData={formData} setFormData={setFormData} />;
      case 2: return <StaffStep formData={formData} setFormData={setFormData} professionalId={professionalId} />;
      case 3: return <ServicesStep formData={formData} setFormData={setFormData} />;
      case 4: return <LocationsStep formData={formData} setFormData={setFormData} />;
      default: return null;
    }
  }

  const progressValue = (step / steps.length) * 100;

  return (
    <div className="wizard max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between mb-2">
            {steps.map((s, i) => (
                <span key={s} className={`text-sm ${i+1 <= step ? 'font-bold text-blue-600' : 'text-gray-500'}`}>{s}</span>
            ))}
        </div>
        <Progress value={progressValue} className="w-full" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
      
      <div className="flex justify-between mt-10">
        <div>
          {onCancel && (
            <Button onClick={onCancel} variant="ghost">Cancelar</Button>
          )}
          <Button onClick={prevStep} variant="outline" disabled={step === 1}>
            Anterior
          </Button>
        </div>
        <Button onClick={step === steps.length ? handleSubmit : nextStep}>
          {step === steps.length ? (isEditing ? 'Guardar Cambios' : 'Crear Empresa') : 'Siguiente'}
        </Button>
      </div>
    </div>
  );
};

export default CreateCompanyWizard;