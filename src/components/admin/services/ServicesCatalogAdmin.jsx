import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2 } from 'lucide-react';
import ProfessionalTypeSelector from '@/components/register/ProfessionalTypeSelector';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

const ServicesCatalogAdmin = ({ servicesCatalog, onServicesChange }) => {
  const [selectedType, setSelectedType] = useState('');
  const [services, setServices] = useState([]);

  useEffect(() => {
    if (selectedType && servicesCatalog[selectedType]) {
      const serviceObjects = servicesCatalog[selectedType].services.map((s, i) => ({
        id: `${selectedType}-${i}`,
        service_name: s,
        service_category: servicesCatalog[selectedType].category,
        is_active: true,
      }));
      setServices(serviceObjects);
    } else {
      setServices([]);
    }
  }, [selectedType, servicesCatalog]);

  const handleAction = (action, serviceName = '') => {
    toast({
      title: `Acción: ${action}`,
      description: `Se ejecutó la acción "${action}" para ${serviceName}.`,
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Gestión de Catálogo de Servicios</CardTitle>
          <CardDescription>Administra los servicios disponibles para cada tipo de profesional.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ProfessionalTypeSelector 
            value={selectedType}
            onChange={setSelectedType}
          />
          
          {selectedType && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  Servicios para <span className="text-blue-600">{servicesCatalog[selectedType]?.category}</span>
                </h3>
                <Button onClick={() => handleAction('Agregar Servicio')}>
                  <Plus className="mr-2 h-4 w-4" />
                  Agregar Servicio
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-gray-50 dark:bg-gray-800/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Servicio</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categoría</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {services.map(service => (
                      <tr key={service.id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{service.service_name}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{service.service_category}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-center">
                          <Badge variant={service.is_active ? 'default' : 'destructive'} className={service.is_active ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}>
                            {service.is_active ? 'Activo' : 'Inactivo'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-center text-sm font-medium">
                          <Button variant="ghost" size="sm" onClick={() => handleAction('Editar', service.service_name)} className="text-blue-600 hover:text-blue-800">
                            <Edit size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleAction('Eliminar', service.service_name)} className="text-red-600 hover:text-red-800">
                            <Trash2 size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ServicesCatalogAdmin;