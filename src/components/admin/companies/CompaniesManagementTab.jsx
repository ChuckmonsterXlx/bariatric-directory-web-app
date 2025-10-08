import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Building, Plus, Search, Filter, MoreVertical } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import EditCompanyModal from '@/components/admin/companies/EditCompanyModal';

const CompaniesManagementTab = ({ companies, onCompaniesChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCompany, setEditingCompany] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleAction = (action, companyName) => {
    toast({ title: `Acción: ${action}`, description: `Se ejecutó la acción "${action}" para ${companyName}.` });
  };

  const toggleCompanyStatus = (companyId) => {
    const updatedCompanies = companies.map(c => 
      c.id === companyId ? { ...c, is_active: !c.is_active } : c
    );
    onCompaniesChange(updatedCompanies);
    const company = companies.find(c => c.id === companyId);
    toast({
      title: `Empresa ${company.is_active ? 'Suspendida' : 'Activada'}`,
      description: `${company.company_name} ha sido ${company.is_active ? 'suspendida' : 'activada'}.`
    });
  };

  const handleSave = (updatedCompany) => {
    let updatedList;
    if (companies.some(c => c.id === updatedCompany.id)) {
      updatedList = companies.map(c => c.id === updatedCompany.id ? updatedCompany : c);
    } else {
      updatedList = [...companies, updatedCompany];
    }
    onCompaniesChange(updatedList);
    setEditingCompany(null);
    setIsCreating(false);
    toast({
      title: "Guardado Exitoso",
      description: `Los datos de ${updatedCompany.company_name} han sido guardados.`,
    });
  };

  const filteredCompanies = useMemo(() => companies.filter(c =>
    c.company_name.toLowerCase().includes(searchTerm.toLowerCase())
  ), [companies, searchTerm]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle className="flex items-center gap-2"><Building /> Gestión de Empresas</CardTitle>
                <CardDescription>Administra los perfiles de clínicas y hospitales.</CardDescription>
              </div>
              <div className="flex w-full sm:w-auto items-center gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar empresa..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button variant="outline" onClick={() => handleAction('Filtrar', '')}>
                  <Filter className="h-4 w-4 mr-2" /> Filtros
                </Button>
                <Button onClick={() => setIsCreating(true)}>
                  <Plus className="h-4 w-4 mr-2" /> Crear
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-center">Miembros</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.map(company => (
                  <TableRow key={company.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={company.company_logo} alt={company.company_name} className="w-10 h-10 rounded-md object-contain bg-gray-100 p-1" />
                        <div>
                          <div className="font-medium">{company.company_name}</div>
                          <Link to={`/empresa/${company.id}`} target="_blank" className="text-xs text-blue-500 hover:underline">Ver perfil</Link>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{company.company_type.replace('_', ' ')}</TableCell>
                    <TableCell className="text-center">{company.staff.length}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={company.is_active ? 'default' : 'destructive'} className={company.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {company.is_active ? 'Activa' : 'Inactiva'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setEditingCompany(company)}>Editar</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toggleCompanyStatus(company.id)} className={company.is_active ? 'text-red-500' : 'text-green-500'}>
                            {company.is_active ? 'Suspender' : 'Activar'}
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
      </motion.div>
      
      {(editingCompany || isCreating) && (
        <EditCompanyModal
          company={editingCompany}
          isOpen={!!editingCompany || isCreating}
          onClose={() => { setEditingCompany(null); setIsCreating(false); }}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default CompaniesManagementTab;