import React, { useState } from 'react';
import { Plus, MoreVertical, Edit, Eye, RefreshCw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { toast } from '@/components/ui/use-toast';
import SponsorFormModal from '@/components/admin/sponsors/SponsorFormModal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const AdminSponsorsPanel = ({ sponsors, onSponsorsChange }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [sponsorToToggle, setSponsorToToggle] = useState(null);

  const handleOpenModal = (sponsor = null) => {
    setEditingSponsor(sponsor);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSponsor(null);
  };

  const handleSaveSponsor = (sponsorData) => {
    let updatedSponsors;
    if (editingSponsor) {
      updatedSponsors = sponsors.map(s => s.id === editingSponsor.id ? { ...s, ...sponsorData } : s);
    } else {
      const newSponsor = { 
        id: `sp_${Date.now()}`, 
        ...sponsorData,
        subscription_status: 'active',
      };
      updatedSponsors = [...sponsors, newSponsor];
    }
    onSponsorsChange(updatedSponsors);
    toast({
      title: `Sponsor ${editingSponsor ? 'actualizado' : 'creado'}`,
      description: `El sponsor ${sponsorData.company_name} ha sido guardado.`,
    });
    handleCloseModal();
  };

  const confirmToggleStatus = (sponsor) => {
    setSponsorToToggle(sponsor);
    setIsAlertOpen(true);
  };

  const toggleSponsorStatus = () => {
    if (!sponsorToToggle) return;
    const updatedSponsors = sponsors.map(s => 
      s.id === sponsorToToggle.id ? { ...s, subscription_status: s.subscription_status === 'active' ? 'suspended' : 'active' } : s
    );
    onSponsorsChange(updatedSponsors);
    toast({
      title: `Sponsor ${sponsorToToggle.subscription_status === 'active' ? 'Suspendido' : 'Activado'}`,
      description: `${sponsorToToggle.company_name} ha sido ${sponsorToToggle.subscription_status === 'active' ? 'suspendido' : 'activado'}.`
    });
    setIsAlertOpen(false);
    setSponsorToToggle(null);
  };

  const handleAction = (action, sponsorName) => {
    toast({ title: `Acción: ${action}`, description: `Se ejecutó la acción "${action}" para ${sponsorName}.` });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString("es-MX", { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Gestión de Sponsors</CardTitle>
            <CardDescription>Administra los patrocinadores de la plataforma.</CardDescription>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="mr-2 h-4 w-4" /> Agregar Sponsor
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead className="text-center">Plan</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="text-center">Vencimiento</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sponsors.map(sponsor => (
                <TableRow key={sponsor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={sponsor.company_logo} className="w-10 h-10 rounded-md object-contain bg-gray-100 p-1" alt={sponsor.company_name} />
                      <div>
                        <div className="font-medium">{sponsor.company_name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{sponsor.sponsor_category.replace('_', ' ')}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center capitalize">
                      <Badge variant="outline"
                          className={sponsor.sponsor_plan === 'avanzado' ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-blue-100 text-blue-700 border-blue-200'}
                      >
                          {sponsor.sponsor_plan}
                      </Badge>
                  </TableCell>
                  <TableCell className="text-center capitalize">
                      <Badge variant="outline"
                          className={sponsor.subscription_status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}
                      >
                          {sponsor.subscription_status}
                      </Badge>
                  </TableCell>
                  <TableCell className="text-center text-sm">{formatDate(sponsor.current_period_end)}</TableCell>
                  <TableCell className="text-right">
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleOpenModal(sponsor)}>
                          <Edit className="mr-2 h-4 w-4" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction('Ver detalles', sponsor.company_name)}>
                          <Eye className="mr-2 h-4 w-4" /> Ver detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction('Renovar', sponsor.company_name)}>
                          <RefreshCw className="mr-2 h-4 w-4" /> Renovar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => confirmToggleStatus(sponsor)} className={sponsor.subscription_status === 'active' ? 'text-red-600 focus:text-red-600' : 'text-green-600 focus:text-green-600'}>
                          <XCircle className="mr-2 h-4 w-4" />
                          {sponsor.subscription_status === 'active' ? 'Suspender' : 'Activar'}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <SponsorFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveSponsor}
        sponsor={editingSponsor}
      />

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esto cambiará el estado de visibilidad del sponsor <span className="font-bold">{sponsorToToggle?.company_name}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSponsorToToggle(null)}>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={toggleSponsorStatus}>Confirmar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default AdminSponsorsPanel;