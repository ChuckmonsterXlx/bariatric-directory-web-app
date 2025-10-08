import React from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const LocationForm = ({ location, index, handleLocationChange, removeLocation }) => {
  return (
    <div className="p-4 border rounded-lg space-y-4 relative bg-gray-50">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Consultorio/Hospital *</label>
          <input
            type="text"
            value={location.name}
            onChange={(e) => handleLocationChange(index, 'name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Centro Médico ABC"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono del Consultorio *</label>
          <input
            type="tel"
            value={location.phone}
            onChange={(e) => handleLocationChange(index, 'phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="+52 XX XXXX XXXX"
          />
        </div>
      </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Dirección Completa *</label>
        <textarea
          rows="2"
          value={location.address}
          onChange={(e) => handleLocationChange(index, 'address', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Calle, número, colonia, ciudad, estado, C.P."
        />
        <p className="text-xs text-gray-500 mt-1">La validación con Google Places se realizará automáticamente.</p>
      </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Horarios de Atención *</label>
        <input
            type="text"
            value={location.hours}
            onChange={(e) => handleLocationChange(index, 'hours', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Lunes a Viernes 9:00 - 18:00"
          />
      </div>
      {index > 0 && (
        <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={() => removeLocation(index)}>
          <Trash2 className="h-4 w-4"/>
        </Button>
      )}
    </div>
  );
};

const CompanyLocationsStep = ({ formData, setFormData }) => {
  const locations = formData.locations || [];

  const handleLocationChange = (index, field, value) => {
    const newLocations = [...locations];
    newLocations[index][field] = value;
    setFormData({ ...formData, locations: newLocations });
  };

  const addLocation = () => {
    const newLocations = [...locations, { name: '', phone: '', address: '', hours: '' }];
    setFormData({ ...formData, locations: newLocations });
    toast({
      title: "Ubicación agregada",
      description: "Puedes empezar a llenar los datos de la nueva ubicación.",
    });
  };

  const removeLocation = (index) => {
    if (locations.length <= 1) {
      toast({
        title: "Acción no permitida",
        description: "Debes tener al menos una ubicación.",
        variant: "destructive",
      });
      return;
    }
    const newLocations = locations.filter((_, i) => i !== index);
    setFormData({ ...formData, locations: newLocations });
    toast({
      title: "Ubicación eliminada",
      description: "La ubicación ha sido removida de la lista.",
    });
  };

  return (
    <div>
      <Label className="text-lg font-semibold">Ubicaciones de la Empresa</Label>
      <p className="text-sm text-muted-foreground mb-4">Agrega todas las sucursales o consultorios de tu empresa.</p>
      
      <div className="space-y-6">
        <div className="space-y-4">
          {locations.map((loc, index) => (
            <LocationForm 
              key={index}
              location={loc}
              index={index}
              handleLocationChange={handleLocationChange}
              removeLocation={removeLocation}
            />
          ))}
        </div>
        <Button variant="outline" onClick={addLocation}>
          <Plus className="h-4 w-4 mr-2" />
          Agregar otra ubicación
        </Button>
      </div>
    </div>
  );
};

export default CompanyLocationsStep;