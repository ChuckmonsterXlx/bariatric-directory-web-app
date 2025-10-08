import React from 'react';
import { motion } from 'framer-motion';
import { Edit, Trash2, Eye, EyeOff, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';

const ExistingBannersList = ({ banners }) => {
  const handleActionClick = (action) => {
    toast({
      title: '🚧 Función no implementada',
      description: `La acción de ${action} se implementará pronto. ¡Puedes solicitarla en tu próximo prompt! 🚀`,
    });
  };

  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Banners Activos y Anteriores</h3>
      {banners && banners.length > 0 ? (
        <div className="space-y-6">
          {banners.map((banner, index) => (
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row items-start gap-4">
                <div className="w-full md:w-1/4">
                  <div className="aspect-[16/9] bg-gray-100 rounded-lg overflow-hidden">
                    <img  class="w-full h-full object-cover" alt={banner.title} src="https://images.unsplash.com/photo-1597096337857-1de36e3ae34b" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-gray-800">{banner.title}</h4>
                    <Badge variant={banner.status === 'active' ? 'default' : 'secondary'} className={`capitalize ${banner.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{banner.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Tipo: <span className="font-medium capitalize text-gray-700">{banner.type}</span></p>
                  <p className="text-sm text-gray-500">Periodo: <span className="font-medium text-gray-700">{banner.startDate} - {banner.endDate}</span></p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span><strong className="text-gray-900">{banner.views.toLocaleString()}</strong> Vistas</span>
                    <span><strong className="text-gray-900">{banner.clicks.toLocaleString()}</strong> Clics</span>
                  </div>
                </div>
                <div className="flex flex-row md:flex-col gap-2 justify-end md:justify-start w-full md:w-auto">
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick('estadísticas')}><BarChart2 className="h-4 w-4 mr-2" /><span>Stats</span></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick('editar')}><Edit className="h-4 w-4 mr-2" /><span>Editar</span></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick('activar/desactivar')}>
                    {banner.status === 'active' ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                    <span>{banner.status === 'active' ? 'Pausar' : 'Activar'}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => handleActionClick('eliminar')}><Trash2 className="h-4 w-4 mr-2" /><span>Eliminar</span></Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-500">Aún no has subido ningún banner.</p>
          <p className="text-sm text-gray-400 mt-1">Usa el formulario de arriba para crear tu primera promoción.</p>
        </div>
      )}
    </div>
  );
};

export default ExistingBannersList;