import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfessionalReviewCard from '@/components/admin/ProfessionalReviewCard';
import { toast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';

const PendingApplicationsTab = ({ professionals, onProfessionalsChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const applications = useMemo(() => 
    professionals.filter(p => p.status === 'pending' || p.status === 'under_review'),
    [professionals]
  );

  const handleApprove = (id) => {
    const updatedProfessionals = professionals.map(p => 
      p.id === id ? { ...p, status: 'approved', approvedDate: new Date().toISOString().split('T')[0] } : p
    );
    onProfessionalsChange(updatedProfessionals);
    toast({
      title: "Profesional Aprobado",
      description: `El profesional ha sido aprobado y ahora es visible en el directorio.`,
      className: 'bg-green-100 text-green-800',
    });
  };

  const handleReject = (id, reason) => {
    const updatedProfessionals = professionals.map(p => 
      p.id === id ? { ...p, status: 'rejected', rejectionReason: reason } : p
    );
    onProfessionalsChange(updatedProfessionals);
    toast({
      title: "Profesional Rechazado",
      description: `La solicitud ha sido rechazada. Razón: ${reason}`,
      variant: 'destructive',
    });
  };

  const filteredApplications = applications.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Centro de Aprobación</h2>
        <div className="flex w-full md:w-auto space-x-2">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Buscar por nombre, especialidad..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10"
            />
          </div>
          <Button variant="outline" className="flex-shrink-0" onClick={() => toast({ title: "🚧 Función no implementada" })}>
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filtros
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {filteredApplications.length > 0 ? (
          filteredApplications.map((application, index) => (
            <ProfessionalReviewCard
              key={application.id}
              professional={application}
              onApprove={handleApprove}
              onReject={handleReject}
              index={index}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">¡Todo en orden!</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">No hay solicitudes pendientes por revisar.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PendingApplicationsTab;