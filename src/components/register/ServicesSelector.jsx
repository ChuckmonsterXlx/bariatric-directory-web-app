import React, { useState, useEffect } from 'react';
import { servicesCatalog } from '@/config/professionalServices';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const ServicesSelector = ({ professionalType, selected, onChange }) => {
  const [availableServices, setAvailableServices] = useState([]);
  const [category, setCategory] = useState('Servicios');
  const [customService, setCustomService] = useState('');

  useEffect(() => {
    if (professionalType && servicesCatalog[professionalType]) {
      setAvailableServices(servicesCatalog[professionalType].services);
      setCategory(servicesCatalog[professionalType].category);
    } else {
      setAvailableServices([]);
      setCategory('Servicios');
    }
  }, [professionalType]);

  const handleCheckboxChange = (service, isChecked) => {
    if (isChecked) {
      onChange([...selected, service]);
    } else {
      onChange(selected.filter(s => s !== service));
    }
  };

  const handleAddCustomService = () => {
    if (customService.trim() && !selected.includes(customService.trim())) {
      onChange([...selected, customService.trim()]);
      setCustomService('');
    }
  };

  const handleRemoveService = (serviceToRemove) => {
    onChange(selected.filter(s => s !== serviceToRemove));
  };

  return (
    <div className="services-selector space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {category} que ofreces *
        </h2>
        <p className="text-gray-600 mb-4">
          Selecciona todos los que apliquen. Estos se mostrarán en tu perfil público.
        </p>
        
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-lg bg-gray-50">
          {availableServices.map(service => (
            <div key={service} className="flex items-center space-x-3">
              <Checkbox
                id={service}
                checked={selected.includes(service)}
                onCheckedChange={(checked) => handleCheckboxChange(service, checked)}
              />
              <Label htmlFor={service} className="text-sm font-normal cursor-pointer">
                {service}
              </Label>
            </div>
          ))}
        </div>
      </div>
      
      <div className="custom-service-input">
        <Label className="block text-sm font-medium mb-2">
          Agregar otro servicio personalizado
        </Label>
        <div className="flex space-x-2">
          <Input
            type="text"
            value={customService}
            onChange={(e) => setCustomService(e.target.value)}
            placeholder="Escribe el nombre del servicio"
            maxLength={200}
          />
          <Button
            type="button"
            onClick={handleAddCustomService}
          >
            Agregar
          </Button>
        </div>
      </div>
      
      {selected.length > 0 && (
        <div className="selected-services">
          <p className="text-sm font-medium mb-2 text-gray-800">Servicios seleccionados:</p>
          <div className="flex flex-wrap gap-2">
            {selected.map((service, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
              >
                {service}
                <button
                  type="button"
                  onClick={() => handleRemoveService(service)}
                  className="ml-2 text-blue-500 hover:text-blue-700"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesSelector;