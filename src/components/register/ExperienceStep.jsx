import React from 'react';

const Checkbox = ({ id, label, checked, onChange }) => (
  <div className="flex items-center">
    <input
      id={id}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
    />
    <label htmlFor={id} className="ml-2 block text-sm text-gray-900">
      {label}
    </label>
  </div>
);

const ExperienceStep = ({ formData, handleInputChange, handleCheckboxChange }) => {
  const services = [
    "Consulta primera vez", "Consulta seguimiento", "Evaluación pre-quirúrgica",
    "Consulta nutricional", "Apoyo psicológico", "Grupos de apoyo"
  ];
  
  const procedures = [
    "Manga Gástrica (Sleeve)", "Bypass Gástrico", "Banda Gástrica Ajustable",
    "Switch Duodenal", "Bypass Gástrico Revisional", "Manga Gástrica Revisional"
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Experiencia Profesional</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Años de Experiencia *</label>
          <input
            type="number"
            min="1"
            max="50"
            value={formData.yearsExperience}
            onChange={(e) => handleInputChange('yearsExperience', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: 15"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pacientes Atendidos</label>
          <input
            type="number"
            min="0"
            max="10000"
            value={formData.patientsAttended}
            onChange={(e) => handleInputChange('patientsAttended', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: 500"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Servicios Ofrecidos *</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 border rounded-lg">
          {services.map(service => (
            <Checkbox
              key={service}
              id={service}
              label={service}
              checked={formData.servicesOffered.includes(service)}
              onChange={(e) => handleCheckboxChange('servicesOffered', service, e.target.checked)}
            />
          ))}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Procedimientos que Realiza *</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 border rounded-lg">
          {procedures.map(procedure => (
            <Checkbox
              key={procedure}
              id={procedure}
              label={procedure}
              checked={formData.proceduresPerformed.includes(procedure)}
              onChange={(e) => handleCheckboxChange('proceduresPerformed', procedure, e.target.checked)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceStep;