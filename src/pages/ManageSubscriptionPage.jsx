import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import SubscriptionDashboard from '@/components/subscriptions/SubscriptionDashboard';

const ManageSubscriptionPage = () => {
  return (
    <>
      <Helmet>
        <title>Gestionar Suscripción - CMCOEM</title>
        <meta name="description" content="Gestiona, actualiza o cancela tu plan de suscripción en el directorio de profesionales de CMCOEM." />
      </Helmet>
      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold">Panel de Suscripción</h1>
              <p className="text-xl mt-2 opacity-90">Todo lo que necesitas para gestionar tu plan en un solo lugar.</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SubscriptionDashboard />
            </div>
        </section>
      </div>
    </>
  );
};

export default ManageSubscriptionPage;