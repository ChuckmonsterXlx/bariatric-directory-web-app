import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import AdminSponsorsPanel from '@/components/admin/sponsors/AdminSponsorsPanel';

const AdminSponsorsPage = () => {
  return (
    <>
      <Helmet>
        <title>Gestión de Sponsors - Admin CMCOEM</title>
        <meta name="description" content="Gestiona los sponsors y sus campañas en el directorio CMCOEM." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex items-center space-x-3 mb-8">
            <Star className="h-8 w-8 text-gray-800" />
            <h1 className="text-3xl font-bold text-gray-900">
              Gestión de Sponsors
            </h1>
          </div>
          
          <AdminSponsorsPanel />

        </motion.div>
      </div>
    </>
  );
};

export default AdminSponsorsPage;