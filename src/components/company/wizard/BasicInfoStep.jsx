import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Hotel as Hospital, Building2, Stethoscope } from 'lucide-react';

const BasicInfoStep = ({ formData, setFormData }) => {
  const types = [
    { value: 'clinica', label: 'Clínica', icon: <Stethoscope className="h-8 w-8 mb-2" /> },
    { value: 'hospital', label: 'Hospital', icon: <Hospital className="h-8 w-8 mb-2" /> },
    { value: 'centro_integral', label: 'Centro Integral', icon: <Building2 className="h-8 w-8 mb-2" /> }
  ];

  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="company_name" className="text-lg font-semibold">Nombre de la Empresa *</Label>
        <Input 
          id="company_name"
          type="text" 
          placeholder="Ej: Clínica Bariátrica Integral" 
          value={formData.company_name}
          onChange={(e) => setFormData({...formData, company_name: e.target.value})}
          required 
          className="mt-2 text-lg p-4"
        />
      </div>
      
      <div>
        <Label className="text-lg font-semibold block mb-2">Tipo de Empresa *</Label>
        <div className="grid grid-cols-3 gap-4">
          {types.map(type => (
            <button
              key={type.value}
              type="button"
              onClick={() => setFormData({...formData, company_type: type.value})}
              className={`flex flex-col items-center justify-center p-6 border-2 rounded-lg transition-all ${
                formData.company_type === type.value 
                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {type.icon}
              <div className="font-semibold">{type.label}</div>
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <Label htmlFor="description" className="text-lg font-semibold">Descripción de la Empresa *</Label>
        <Textarea 
          id="description"
          placeholder="Describe la misión, visión y los servicios principales de tu empresa." 
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          rows={5}
          className="mt-2"
        />
      </div>
    </div>
  );
};

export default BasicInfoStep;