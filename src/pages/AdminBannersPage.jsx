import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';

const AdminBannersPage = () => {
  React.useEffect(() => {
    toast({
      title: "Página no disponible",
      description: "La gestión de banners ha sido deshabilitada.",
      variant: "destructive"
    });
  }, []);

  return (
    <>
      <Helmet>
        <title>Gestión de Banners Deshabilitada - CMCOEM</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center p-8 bg-white rounded-lg shadow-lg"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Gestión de Banners Deshabilitada</h1>
          <p className="text-gray-600">
            Esta funcionalidad ya no está disponible en la plataforma.
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default AdminBannersPage;