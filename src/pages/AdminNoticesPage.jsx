import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import AdminNoticesTab from '@/components/admin/notices/AdminNoticesTab';

const AdminNoticesPage = () => {
  return (
    <>
      <Helmet>
        <title>Gestión de Avisos - Admin CMCOEM</title>
        <meta name="description" content="Crea y gestiona avisos para los profesionales del directorio." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex items-center space-x-3 mb-8">
            <Bell className="h-8 w-8 text-gray-800" />
            <h1 className="text-3xl font-bold text-gray-900">
              Gestión de Avisos
            </h1>
          </div>
          
          <AdminNoticesTab />

        </motion.div>
      </div>
    </>
  );
};

export default AdminNoticesPage;