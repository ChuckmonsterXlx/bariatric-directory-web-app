import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from '@/components/subscriptions/CheckoutForm';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptions';
import { toast } from '@/components/ui/use-toast';
import { Lock } from 'lucide-react';

const CheckoutPage = () => {
  const location = useLocation();
  const [stripePromise, setStripePromise] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [price, setPrice] = useState(0);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const planId = searchParams.get('plan');
    const cycle = searchParams.get('cycle');
    const stripePk = searchParams.get('stripe_pk');
    const planPrice = searchParams.get('price');

    if (stripePk) {
      setStripePromise(loadStripe(stripePk));
    } else {
        toast({
            title: "Clave de Stripe no encontrada",
            description: "Por favor, proporciona tu clave publicable de Stripe para continuar.",
            variant: "destructive",
        });
    }

    if (planId && cycle && planPrice) {
      const plan = Object.values(SUBSCRIPTION_PLANS).find(p => p.id === planId);
      if (plan) {
        setSelectedPlan(plan);
        setBillingCycle(cycle);
        setPrice(parseFloat(planPrice));
        
        // SIMULATE backend call to create a Payment Intent
        setTimeout(() => {
            setClientSecret('pi_3sample_secret_sample'); // Dummy client secret
            toast({
                title: "Checkout listo",
                description: "Se ha simulado la creación de una intención de pago.",
            });
        }, 1000);

      }
    }
  }, [location.search]);

  if (!selectedPlan) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <p className="text-lg text-gray-600">Cargando información del plan...</p>
        </div>
    );
  }

  const options = {
    clientSecret,
    appearance: {
        theme: 'stripe',
        variables: {
            colorPrimary: '#0ea5e9',
            colorBackground: '#ffffff',
            colorText: '#334155',
            colorDanger: '#df1b41',
            fontFamily: 'Ideal Sans, system-ui, sans-serif',
            spacingUnit: '4px',
            borderRadius: '4px',
        }
    },
  };

  return (
    <>
      <Helmet>
        <title>Checkout - {selectedPlan.name} - CMCOEM</title>
        <meta name="description" content={`Completa tu suscripción al plan ${selectedPlan.name}.`} />
      </Helmet>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8"
        >
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumen de tu Orden</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <div>
                            <p className="font-semibold text-gray-800">Plan {selectedPlan.name}</p>
                            <p className="text-sm text-gray-600 capitalize">{billingCycle === 'monthly' ? 'Facturación Mensual' : billingCycle === 'quarterly' ? 'Facturación Trimestral' : 'Facturación Anual'}</p>
                        </div>
                        <p className="text-lg font-bold text-gray-900">${price.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between font-bold text-xl">
                            <span>Total</span>
                            <span>${price.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})} <span className="text-sm font-normal text-gray-500">MXN</span></span>
                        </div>
                    </div>
                </div>
                <div className="mt-8 text-center text-sm text-gray-500 flex items-center justify-center">
                    <Lock className="w-4 h-4 mr-2" />
                    <p>Pagos seguros procesados por Stripe.</p>
                </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Información de Pago</h2>
                {clientSecret && stripePromise && (
                    <Elements stripe={stripePromise} options={options}>
                        <CheckoutForm />
                    </Elements>
                )}
                {!clientSecret && <p>Generando formulario de pago seguro...</p>}
                {!stripePromise && <p className="text-red-500">La integración con Stripe no está configurada. Por favor, proporciona una clave publicable.</p>}
            </div>
        </motion.div>
      </div>
    </>
  );
};

export default CheckoutPage;