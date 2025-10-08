import React from 'react';
import { motion } from 'framer-motion';
import { professionalTypes } from '@/config/professionalTypes';

const ProfessionalTypeSelector = ({ value, onChange }) => {
  const selectedType = professionalTypes.find(t => t.code === value);

  return (
    <div className="professional-type-selector">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Selecciona tu tipo de profesional *</h2>
      <p className="text-gray-600 mb-6">Este paso es crucial para personalizar tu perfil y los servicios que ofreces.</p>
      
      <div className="type-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {professionalTypes.map(type => (
          <motion.button
            key={type.code}
            type="button"
            onClick={() => onChange(type.code)}
            className={`type-card p-4 border-2 rounded-lg text-center transition-all duration-200 ${
              value === type.code ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-200 hover:border-blue-400 hover:shadow-md'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-4xl mb-2 mx-auto">{type.icon}</div>
            <div className="text-sm font-semibold text-gray-800">{type.name}</div>
          </motion.button>
        ))}
      </div>
      
      {selectedType && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="selected-type-info mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <p className="text-sm text-blue-800">
            {selectedType.description}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default ProfessionalTypeSelector;