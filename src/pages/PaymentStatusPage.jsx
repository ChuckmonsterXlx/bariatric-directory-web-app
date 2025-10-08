import React, { useEffect, useState, Suspense } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSubscription } from '@/context/SubscriptionContext';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptions';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const PaymentStatusPage = () => {
  const query = useQuery();
  const navigate = useNavigate();
  const { setSubscription } = useSubscription();
  const [status, setStatus] = useState('processing');
  const [error, setError] = useState(null);

  useEffect(() => {
    // This is a simulation.
    // In a real app, you would get the status from your backend,
    // which would have been updated by a Stripe webhook.
    const paymentIntentStatus = query.get('redirect_status');

    setTimeout(() => {
        if (paymentIntentStatus === 'succeeded') {
            setStatus('success');
            // Here we simulate updating the user's subscription
            const planId = 'plan_premium'; // Example: upgrade to premium
            const newPlan = SUBSCRIPTION_PLANS[planId];
            setSubscription({
                planId: newPlan.id,
                status: 'active',
                nextBillingDate: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
                billingCycle: 'monthly',
            });
        } else if (paymentIntentStatus === 'failed') {
            setStatus('failed');
            setError('El pago no pudo ser procesado. Por favor, intenta con otro método de pago.');
        } else {
             // For simulation purposes, we'll default to success if no status is present
            setStatus('success');
            const planId = 'plan_destacado';
            const newPlan = SUBSCRIPTION_PLANS[planId];
            setSubscription({
                planId: newPlan.id,
                status: 'active',
                nextBillingDate: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
                billingCycle: 'monthly',
            });
        }
    }, 2000); // Simulate network delay
    
  }, [query, setSubscription]);

  const statusConfig = {
    processing: {
      icon: <Loader className="w-24 h-24 text-blue-500 animate-spin" />,
      title: 'Procesando tu pago...',
      message: 'Estamos confirmando tu pago. Esto puede tardar unos segundos.',
    },
    success: {
      icon: <CheckCircle className="w-24 h-24 text-green-500" />,
      title: '¡Pago Exitoso!',
      message: 'Tu suscripción ha sido activada. ¡Bienvenido a bordo!',
    },
    failed: {
      icon: <XCircle className="w-24 h-24 text-red-500" />,
      title: 'Pago Fallido',
      message: error || 'Hubo un problema al procesar tu pago.',
    },
  };
  
  const currentStatus = statusConfig[status];

  return (
    <>
      <Helmet>
        <title>Estado del Pago - CMCOEM</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-lg w-full"
        >
          <motion.div
            key={status}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            {currentStatus.icon}
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentStatus.title}</h1>
          <p className="text-gray-600 mb-8">{currentStatus.message}</p>
          
          {status === 'success' && (
            <Button onClick={() => navigate('/mi-suscripcion')}>
              Ir a mi Suscripción
            </Button>
          )}
          {status === 'failed' && (
            <Button onClick={() => navigate('/mi-suscripcion')}>
              Intentar de Nuevo
            </Button>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default PaymentStatusPage;