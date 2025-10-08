import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building } from 'lucide-react';
import CreateCompanyWizard from '@/components/company/CreateCompanyWizard';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const CreateCompanyPage = () => {
  const { user } = useAuth();
  // In a real app, you'd get the professional ID from the logged-in user
  const professionalId = user?.id || '1'; 

  return (
    <>
      <Helmet>
        <title>Crear Perfil de Empresa - CMCOEM</title>
        <meta name="description" content="Crea el perfil de tu clínica u hospital en el directorio CMCOEM." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center space-x-3 mb-8">
            <Building className="h-8 w-8 text-gray-800" />
            <h1 className="text-3xl font-bold text-gray-900">
              Crear Perfil de Empresa
            </h1>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <CreateCompanyWizard professionalId={professionalId} />
          </div>

        </motion.div>
      </div>
    </>
  );
};

export default CreateCompanyPage;