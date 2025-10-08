import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building, Edit, Users, Server, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, Navigate } from 'react-router-dom';
import { useCompany } from '@/contexts/CompanyContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import CreateCompanyWizard from '@/components/company/CreateCompanyWizard';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const ManageCompanyPage = () => {
    const { company, loading } = useCompany();
    const { user } = useAuth();
    const [editingSection, setEditingSection] = useState(null);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (!company) {
        return <Navigate to="/mi-empresa/crear" replace />;
    }
    
    const professionalId = user?.id || '1';

    const sections = [
        { key: 'info', title: 'Información General', icon: Edit, description: 'Edita el nombre, logo, descripción y tipo de empresa.' },
        { key: 'staff', title: 'Gestionar Equipo', icon: Users, description: 'Agrega o elimina profesionales de tu equipo.' },
        { key: 'services', title: 'Gestionar Servicios', icon: Server, description: 'Define los servicios y tratamientos que ofrece tu empresa.' },
        { key: 'locations', title: 'Gestionar Ubicaciones', icon: MapPin, description: 'Administra las diferentes sucursales o consultorios.' },
    ];

    const getWizardStep = (sectionKey) => {
        switch (sectionKey) {
            case 'info': return 1;
            case 'staff': return 2;
            case 'services': return 3;
            case 'locations': return 4;
            default: return 1;
        }
    };

    return (
        <>
            <Helmet>
                <title>Gestionar Empresa - CMCOEM</title>
                <meta name="description" content="Gestiona el perfil de tu empresa, el equipo, los servicios y más." />
            </Helmet>
            <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="flex items-center space-x-3 mb-4">
                        {company.company_logo && <img src={company.company_logo} alt="Company Logo" className="h-12 w-12 rounded-lg" src="https://images.unsplash.com/photo-1485531865381-286666aa80a9" />}
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">{company.company_name}</h1>
                            <p className="text-muted-foreground">Panel de Gestión</p>
                        </div>
                    </div>
                    <div className="mb-8">
                        <Button asChild><Link to={`/empresa/${company.id}`}>Ver Perfil Público</Link></Button>
                    </div>
          
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {sections.map((section) => {
                            const Icon = section.icon;
                            return (
                                <Card key={section.key} className="hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2"><Icon /> {section.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground mb-4">{section.description}</p>
                                        <Button onClick={() => setEditingSection(section.key)}>Editar {section.title}</Button>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            <Dialog open={!!editingSection} onOpenChange={(isOpen) => !isOpen && setEditingSection(null)}>
                <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle>Editando: {sections.find(s => s.key === editingSection)?.title}</DialogTitle>
                    </DialogHeader>
                    <div className="overflow-y-auto flex-grow pr-6">
                        <CreateCompanyWizard
                            professionalId={professionalId}
                            initialData={company}
                            onSave={() => setEditingSection(null)}
                            onCancel={() => setEditingSection(null)}
                        />
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ManageCompanyPage;