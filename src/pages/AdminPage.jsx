import React, { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { LayoutDashboard, UserPlus, Lock } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AdminTabs from '@/components/admin/AdminTabs';
import AdminStats from '@/components/admin/AdminStats';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { usePermissions } from '@/hooks/usePermissions';
import { PERMISSIONS } from '@/config/permissions';
import { professionals as initialProfessionals } from '@/config/mockData';
import { companies as initialCompanies } from '@/config/companies';
import { users as initialUsers } from '@/config/mockData';
import { subscriptions as initialSubscriptions } from '@/config/mockData';
import { sponsors as initialSponsors } from '@/config/sponsors';
import { servicesCatalog as initialServices } from '@/config/professionalServices';
import { toast } from '@/components/ui/use-toast';

const AdminPage = () => {
  const { user, loading } = useAuth();
  const { can } = usePermissions();

  const [professionals, setProfessionals] = useState(initialProfessionals);
  const [companies, setCompanies] = useState(initialCompanies);
  const [users, setUsers] = useState(initialUsers);
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [sponsors, setSponsors] = useState(initialSponsors);
  const [servicesCatalog, setServicesCatalog] = useState(initialServices);

  const handleProfessionalUpdate = useCallback((updatedProfessionals) => {
    setProfessionals(updatedProfessionals);
    toast({ title: "Lista de profesionales actualizada." });
  }, []);

  const handleCompanyUpdate = useCallback((updatedCompanies) => {
    setCompanies(updatedCompanies);
    toast({ title: "Lista de empresas actualizada." });
  }, []);

  const handleUsersUpdate = useCallback((updatedUsers) => {
    setUsers(updatedUsers);
    toast({ title: "Lista de usuarios actualizada." });
  }, []);

  const handleSubscriptionsUpdate = useCallback((updatedSubscriptions) => {
    setSubscriptions(updatedSubscriptions);
    toast({ title: "Lista de suscripciones actualizada." });
  }, []);
  
  const handleSponsorsUpdate = useCallback((updatedSponsors) => {
    setSponsors(updatedSponsors);
    toast({ title: "Lista de sponsors actualizada." });
  }, []);

  const handleServicesUpdate = useCallback((updatedServices) => {
    setServicesCatalog(updatedServices);
    toast({ title: "Catálogo de servicios actualizado." });
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!can(PERMISSIONS.VIEW_DASHBOARD)) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-center p-4">
        <Lock className="h-16 w-16 text-red-500 mb-4" />
        <h1 className="text-3xl font-bold">Acceso Denegado</h1>
        <p className="text-lg mt-2">No tienes permisos para acceder a esta sección.</p>
        <Button asChild className="mt-6">
          <Link to="/">Volver al Inicio</Link>
        </Button>
      </div>
    );
  }

  const tabProps = {
    professionals,
    companies,
    users,
    subscriptions,
    sponsors,
    servicesCatalog,
    onProfessionalsChange: handleProfessionalUpdate,
    onCompaniesChange: handleCompanyUpdate,
    onUsersChange: handleUsersUpdate,
    onSubscriptionsChange: handleSubscriptionsUpdate,
    onSponsorsChange: handleSponsorsUpdate,
    onServicesChange: handleServicesUpdate,
  };

  return (
    <>
      <Helmet>
        <title>Panel de Administración - CMCOEM</title>
        <meta name="description" content="Panel de administración para gestionar el directorio de profesionales de CMCOEM." />
      </Helmet>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <header className="bg-white dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-lg shadow-lg">
                  <LayoutDashboard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Panel de Administración
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Bienvenido, {user.email}</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/registro">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Ir a Registro
                </Link>
              </Button>
            </motion.div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 w-full">
          <AdminStats />
          <div className="mt-8">
            <AdminTabs {...tabProps} />
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminPage;