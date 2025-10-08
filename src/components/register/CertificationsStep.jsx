import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import CMCOEMMembershipQuestion from '@/components/register/CMCOEMMembershipQuestion';

const CertificationsStep = ({ formData, setFormData }) => {

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Certificaciones y Membresía</h2>
      <p className="text-gray-600 mb-6">Proporciona tus credenciales profesionales. La verificación de membresía CMCOEM te dará beneficios exclusivos.</p>

      <CMCOEMMembershipQuestion formData={formData} setFormData={setFormData} />

      <div className="space-y-4 pt-6 border-t">
        <div>
          <Label htmlFor="professionalLicense" className="block text-sm font-medium text-gray-700 mb-2">Cédula Profesional *</Label>
          <Input
            id="professionalLicense"
            type="text"
            value={formData.professionalLicense}
            onChange={(e) => handleInputChange('professionalLicense', e.target.value)}
            placeholder="Ej: 1234567"
          />
        </div>
        
        <div>
          <Label htmlFor="specialtyLicense" className="block text-sm font-medium text-gray-700 mb-2">Cédula de Especialidad</Label>
          <Input
            id="specialtyLicense"
            type="text"
            value={formData.specialtyLicense}
            onChange={(e) => handleInputChange('specialtyLicense', e.target.value)}
            placeholder="Ej: 87654321"
          />
        </div>

        <div>
          <Label htmlFor="cmcoemCertification" className="block text-sm font-medium text-gray-700 mb-2">Número de Certificación CMCOEM (opcional)</Label>
          <Input
            id="cmcoemCertification"
            type="text"
            value={formData.cmcoemCertification}
            onChange={(e) => handleInputChange('cmcoemCertification', e.target.value)}
            placeholder="Si no eres socio, puedes poner tu ID de certificación aquí"
          />
        </div>
      </div>
    </div>
  );
};

export default CertificationsStep;