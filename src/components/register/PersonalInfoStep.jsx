import React from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const PersonalInfoStep = ({ formData, handleInputChange }) => {
  const handlePhotoUpload = () => {
    toast({
      title: "🚧 Carga de foto no implementada",
      description: "¡Pero no te preocupes! Puedes solicitarlo en tu próximo prompt! 🚀"
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Información Personal y Profesional</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Foto Profesional *</label>
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-gray-200 mb-4 flex items-center justify-center">
              <img  className="w-32 h-32 rounded-full object-cover" alt="Foto de perfil del profesional" src="https://images.unsplash.com/photo-1659353885824-1199aeeebfc6" />
            </div>
            <Button variant="outline" size="sm" onClick={handlePhotoUpload}>
              <Upload className="h-4 w-4 mr-2" />
              Subir Foto
            </Button>
            <p className="text-xs text-gray-500 mt-2 text-center">JPG/PNG, máx 2MB. Mín 400x400px.</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre(s) *</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingresa tu nombre"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Apellidos *</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingresa tus apellidos"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="tu@email.com"
            />
          </div>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Biografía Profesional *</label>
        <textarea
          rows="5"
          value={formData.biography}
          onChange={(e) => handleInputChange('biography', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Describe tu experiencia, enfoque y filosofía de trabajo (máx. 500 palabras)..."
        />
      </div>
    </div>
  );
};

export default PersonalInfoStep;