import React from 'react';
import { Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { professionalTypes } from '@/config/professionalTypes';
import CMCOEMVerifiedBadge from '@/components/badges/CMCOEMVerifiedBadge';

const SectionReview = ({ title, onEdit, children }) => (
  <div className="p-4 border rounded-lg bg-gray-50">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <Button variant="ghost" size="sm" onClick={onEdit}>
        <Edit className="h-4 w-4 mr-2" /> Editar
      </Button>
    </div>
    <div className="space-y-2 text-sm text-gray-600">
      {children}
    </div>
  </div>
);

const ReviewItem = ({ label, value }) => (
  <div className="grid grid-cols-3 gap-2">
    <span className="font-medium text-gray-500 col-span-1">{label}</span>
    <span className="col-span-2">{value || "No especificado"}</span>
  </div>
);

const ReviewStep = ({ formData, setCurrentStep }) => {
  const professionalType = professionalTypes.find(t => t.code === formData.professionalType);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Revisar y Enviar</h2>
      <p className="text-gray-600 mb-6">Por favor, revisa que toda tu información sea correcta antes de enviar tu solicitud para aprobación.</p>
      
      <div className="space-y-4">
        <SectionReview title="Tipo de Profesional" onEdit={() => setCurrentStep(1)}>
          <ReviewItem label="Tipo" value={professionalType?.name} />
        </SectionReview>

        <SectionReview title="Información Personal" onEdit={() => setCurrentStep(2)}>
          <ReviewItem label="Nombre" value={`${formData.firstName} ${formData.lastName}`} />
          <ReviewItem label="Email" value={formData.email} />
          <ReviewItem label="Biografía" value={`${formData.biography.substring(0, 100)}...`} />
        </SectionReview>

        <SectionReview title="Certificaciones y Membresía" onEdit={() => setCurrentStep(3)}>
          <ReviewItem label="Socio CMCOEM" value={formData.is_cmcoem_member ? 'Sí' : 'No'} />
          {formData.is_cmcoem_member && (
            <>
              <ReviewItem label="Clave Socio" value={formData.cmcoem_member_id} />
              <div className="flex items-center">
                <span className="font-medium text-gray-500 col-span-1 grid grid-cols-3 gap-2 w-full">Verificado</span>
                <span className="col-span-2">
                  <CMCOEMVerifiedBadge isMember={formData.cmcoem_member_verified} tier={formData.membership_tier} verified={formData.cmcoem_member_verified} />
                </span>
              </div>
            </>
          )}
          <ReviewItem label="Cédula Prof." value={formData.professionalLicense} />
          <ReviewItem label="Cédula Esp." value={formData.specialtyLicense} />
        </SectionReview>

        <SectionReview title="Servicios" onEdit={() => setCurrentStep(4)}>
          <ReviewItem label="Servicios" value={formData.servicesOffered.join(', ')} />
        </SectionReview>

        <SectionReview title="Ubicaciones" onEdit={() => setCurrentStep(5)}>
          {formData.locations.map((loc, index) => (
            <div key={index} className="p-2 border-t mt-2">
              <ReviewItem label={`Ubicación ${index + 1}`} value={loc.name} />
              <ReviewItem label="Dirección" value={loc.address} />
              <ReviewItem label="Teléfono" value={loc.phone} />
            </div>
          ))}
        </SectionReview>

        <SectionReview title="Contacto" onEdit={() => setCurrentStep(6)}>
          <ReviewItem label="WhatsApp" value={formData.whatsapp} />
          <ReviewItem label="Sitio Web" value={formData.website} />
          <ReviewItem label="Instagram" value={formData.instagram} />
        </SectionReview>
      </div>
    </div>
  );
};

export default ReviewStep;