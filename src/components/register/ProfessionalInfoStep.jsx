import React from 'react';

const ProfessionalInfoStep = ({ formData, handleInputChange, specialties }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Información Profesional</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Especialidad *
          </label>
          <select
            value={formData.specialty}
            onChange={(e) => handleInputChange('specialty', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Selecciona tu especialidad</option>
            {specialties.map(specialty => (
              <option key={specialty} value={specialty}>{specialty}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cédula Profesional *
          </label>
          <input
            type="text"
            value={formData.license}
            onChange={(e) => handleInputChange('license', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Número de cédula"
          />
        </div>
        
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Años de Experiencia *
          </label>
          <select
            value={formData.experience}
            onChange={(e) => handleInputChange('experience', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Selecciona años de experiencia</option>
            <option value="1-3">1-3 años</option>
            <option value="4-7">4-7 años</option>
            <option value="8-12">8-12 años</option>
            <option value="13-20">13-20 años</option>
            <option value="20+">Más de 20 años</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalInfoStep;