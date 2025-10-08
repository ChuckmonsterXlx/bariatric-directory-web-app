import React from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';

const services = [
  "Consulta primera vez", "Consulta seguimiento", "Evaluación pre-quirúrgica",
  "Consulta nutricional", "Apoyo psicológico", "Grupos de apoyo"
];

const availability = [
  "Disponible hoy", "Disponibilidad fines de semana"
];

const AdvancedFilters = ({ searchParams, setSearchParams, onApply, onClear }) => {
  const distanceValue = searchParams.distance > 100 ? 101 : searchParams.distance;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
       <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distancia</h3>
        <Slider
          defaultValue={[distanceValue]}
          max={101}
          step={1}
          onValueChange={(value) => setSearchParams(prev => ({...prev, distance: value[0]}))}
        />
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>0 km</span>
          <span>{distanceValue > 100 ? '100+ km' : `${distanceValue} km`}</span>
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Servicios Ofrecidos</h3>
        <div className="space-y-3">
          {services.map(service => (
            <div key={service} className="flex items-center space-x-2">
              <Checkbox id={service} />
              <Label htmlFor={service} className="font-normal text-gray-700">{service}</Label>
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Disponibilidad</h3>
        <div className="space-y-3">
          {availability.map(avail => (
            <div key={avail} className="flex items-center space-x-2">
              <Checkbox id={avail} />
              <Label htmlFor={avail} className="font-normal text-gray-700">{avail}</Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex flex-col gap-2">
        <Button onClick={onApply}>Aplicar Filtros</Button>
        <Button variant="ghost" onClick={onClear}>Limpiar Filtros</Button>
      </div>
    </div>
  );
};

export default AdvancedFilters;