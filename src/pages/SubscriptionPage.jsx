import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptions';
import PlanCard from '@/components/subscriptions/PlanCard';
import SubscriptionToggle from '@/components/subscriptions/SubscriptionToggle';
import { toast } from '@/components/ui/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

const SubscriptionPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [professionalDetails] = useState({
    cmcoem_member_verified: true,
  });

  return (
    <>
      <Helmet>
        <title>Planes de Suscripción - CMCOEM</title>
        <meta name="description" content="Elige el plan de suscripción que mejor se adapte a tus necesidades y destaca en el directorio de profesionales de CMCOEM." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold">Potencia tu Perfil Profesional</h1>
            <p className="text-xl md:text-2xl mt-4 opacity-90">
              Elige el plan que mejor se adapte a tus necesidades y conecta con más pacientes.
            </p>
          </motion.div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center mb-12"
            >
              <SubscriptionToggle billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
              {professionalDetails.cmcoem_member_verified && (
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm">
                  <span>✓</span>
                  <span className="font-semibold">
                    Descuento adicional de socio CMCOEM aplicado
                  </span>
                </div>
              )}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch justify-center">
              {Object.values(SUBSCRIPTION_PLANS).map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex"
                >
                  <PlanCard 
                    plan={plan} 
                    billingCycle={billingCycle} 
                    professionalDetails={professionalDetails} 
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 max-w-2xl mx-auto"
            >
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>¿No eres socio CMCOEM?</AlertTitle>
                  <AlertDescription>
                    Los planes Premium son exclusivos para socios verificados. <a href="#" onClick={() => toast({title: 'Funcionalidad no implementada'})} className="font-bold text-blue-600 hover:underline">¡Únete hoy</a> y obtén acceso a planes avanzados y descuentos exclusivos!
                  </AlertDescription>
                </Alert>
            </motion.div>

          </div>
        </section>
      </div>
    </>
  );
};

export default SubscriptionPage;