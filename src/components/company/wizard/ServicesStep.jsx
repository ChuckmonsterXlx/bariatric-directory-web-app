import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PlusCircle, X, Server } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const ServicesStep = ({ formData, setFormData }) => {
  const [newService, setNewService] = useState({ id: null, service_name: '', service_description: '', price_range: '' });

  const addService = () => {
    if (!newService.service_name) return;
    setFormData({ ...formData, services: [...formData.services, { ...newService, id: Date.now() }] });
    setNewService({ id: null, service_name: '', service_description: '', price_range: '' });
  };
  
  const removeService = (serviceId) => {
      setFormData({...formData, services: formData.services.filter(s => s.id !== serviceId)});
  };

  return (
    <div>
      <Label className="text-lg font-semibold">Servicios de la Empresa</Label>
      <p className="text-sm text-muted-foreground mb-4">Define los principales servicios, tratamientos o paquetes que ofrece tu empresa.</p>

      <Card className="bg-gray-50 p-4 mb-6">
        <CardContent className="p-0 space-y-4">
          <h3 className="font-semibold">Agregar nuevo servicio</h3>
          <div>
            <Label htmlFor="service_name">Nombre del servicio *</Label>
            <Input
              id="service_name"
              type="text"
              placeholder="Ej: Paquete de Manga Gástrica"
              value={newService.service_name}
              onChange={(e) => setNewService({...newService, service_name: e.target.value})}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="service_desc">Descripción (opcional)</Label>
            <Textarea
              id="service_desc"
              placeholder="Describe qué incluye el servicio"
              value={newService.service_description}
              onChange={(e) => setNewService({...newService, service_description: e.target.value})}
              className="bg-white"
            />
          </div>
          <div>
            <Label htmlFor="service_price">Rango de precio (opcional)</Label>
            <Input
              id="service_price"
              type="text"
              placeholder="Ej: $120,000 - $150,000 MXN"
              value={newService.price_range}
              onChange={(e) => setNewService({...newService, price_range: e.target.value})}
              className="bg-white"
            />
          </div>
          <Button onClick={addService} className="w-full sm:w-auto">
            <PlusCircle className="mr-2 h-4 w-4" />
            Agregar Servicio
          </Button>
        </CardContent>
      </Card>
      
      <div className="mt-6 space-y-3">
        <h3 className="font-semibold">Servicios Agregados:</h3>
        {formData.services.length === 0 ? (
            <div className="text-center py-6 border-2 border-dashed rounded-lg">
                <Server className="mx-auto h-10 w-10 text-gray-400" />
                <p className="mt-2 text-gray-500">Aún no has agregado ningún servicio.</p>
            </div>
        ) : (
            formData.services.map(service => (
              <div key={service.id} className="p-4 border rounded-lg bg-white shadow-sm flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{service.service_name}</h4>
                    {service.service_description && <p className="text-sm text-gray-600 mt-1">{service.service_description}</p>}
                    {service.price_range && <p className="text-sm text-green-600 font-medium mt-1">{service.price_range}</p>}
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeService(service.id)}>
                      <X className="h-4 w-4" />
                  </Button>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default ServicesStep;