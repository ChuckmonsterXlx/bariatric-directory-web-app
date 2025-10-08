import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import EditProfessionalModal from '@/components/admin/EditProfessionalModal';

const ApprovedProfessionalsTab = ({ professionals, onProfessionalsChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProfessional, setEditingProfessional] = useState(null);

  const approvedProfessionals = useMemo(() => 
    professionals.filter(p => p.status === 'approved'),
    [professionals]
  );

  const handleSave = (updatedProfessional) => {
    const updatedList = professionals.map(p => 
      p.id === updatedProfessional.id ? updatedProfessional : p
    );
    onProfessionalsChange(updatedList);
    setEditingProfessional(null);
    toast({
      title: "Profesional Actualizado",
      description: `Los datos de ${updatedProfessional.name} han sido guardados.`,
    });
  };
  
  const filteredProfessionals = approvedProfessionals.filter(prof => 
    prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prof.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profesionales Aprobados</h2>
          <div className="flex w-full sm:w-auto space-x-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => toast({ title: "🚧 Función no implementada" })}>
              <Filter className="mr-2 h-4 w-4" />
              Filtros
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional, index) => (
            <motion.div
              key={professional.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{professional.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">{professional.specialty}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{professional.city}, {professional.state}</p>
                </div>
                {professional.isPremium && (
                   <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 flex items-center gap-1">
                      <Star size={12}/> PREMIUM
                  </Badge>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Fecha de Aprobación</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{professional.approvedDate}</p>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  <Link to={`/profesional/${professional.id}`} target="_blank">Ver Perfil</Link>
                </Button>
                <Button
                  onClick={() => setEditingProfessional(professional)}
                  size="sm"
                  className="flex-1"
                >
                  Editar
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      {editingProfessional && (
        <EditProfessionalModal
          professional={editingProfessional}
          isOpen={!!editingProfessional}
          onClose={() => setEditingProfessional(null)}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default ApprovedProfessionalsTab;