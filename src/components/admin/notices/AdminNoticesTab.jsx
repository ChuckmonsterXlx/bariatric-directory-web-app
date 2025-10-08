import React, { useState } from 'react';
import { Bell, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';
import CreateNoticeModal from '@/components/admin/notices/CreateNoticeModal';

const professionalsWithNotices = [
  { id: 1, name: 'Dr. Carlos Mendoza', noticeCount: 2, lastNotice: '2025-10-01' },
  { id: 2, name: 'Dra. Ana Torres', noticeCount: 1, lastNotice: '2025-10-03' },
  { id: 3, name: 'Dr. Luis Navarro', noticeCount: 0, lastNotice: null },
];

const AdminNoticesTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProfessional, setSelectedProfessional] = useState(null);

  const handleOpenModal = (professional) => {
    setSelectedProfessional(professional);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProfessional(null);
  };

  const handleSaveNotice = () => {
    toast({ title: "Aviso Creado", description: `El aviso para ${selectedProfessional.name} ha sido creado y enviado.` });
  };
  
  const handleViewNotices = () => {
      toast({title: "🚧 Funcionalidad no implementada", description: "Aquí se mostrarían los avisos existentes para este profesional."});
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Avisos a Profesionales</CardTitle>
          <CardDescription>Envía notificaciones y avisos importantes a los profesionales del directorio.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Profesional</TableHead>
                <TableHead className="text-center">Avisos Enviados</TableHead>
                <TableHead className="text-center">Último Aviso</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {professionalsWithNotices.map(prof => (
                <TableRow key={prof.id}>
                  <TableCell className="font-medium">{prof.name}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={prof.noticeCount > 0 ? "default" : "secondary"}>{prof.noticeCount}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {prof.lastNotice ? new Date(prof.lastNotice).toLocaleDateString('es-MX') : 'N/A'}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={handleViewNotices}>Ver Avisos</Button>
                    <Button size="sm" onClick={() => handleOpenModal(prof)}>
                      <PlusCircle className="mr-2 h-4 w-4" /> Crear Aviso
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {isModalOpen && selectedProfessional && (
        <CreateNoticeModal 
          professional={selectedProfessional}
          onClose={handleCloseModal}
          onSave={handleSaveNotice}
        />
      )}
    </>
  );
};

export default AdminNoticesTab;