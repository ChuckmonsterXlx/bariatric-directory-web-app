import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptions';
import SubscriptionToggle from '@/components/subscriptions/SubscriptionToggle';
import FeaturesList from '@/components/subscriptions/FeaturesList';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const PlanSelector = ({ currentPlan, onPlanSelect }) => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState(currentPlan?.billingCycle || 'monthly');
  const plans = Object.values(SUBSCRIPTION_PLANS);

  const handleSelect = (planId, cycle) => {
    // This is a simulation, so we don't need the Stripe key here.
    // The CheckoutPage will handle prompting for the key.
    onPlanSelect(planId, cycle);
  };

  const calculateSavings = (plan, cycle) => {
    if (cycle === 'monthly' || plan.price.monthly === 0) return 0;
    
    const monthlyTotal = plan.price.monthly * (cycle === 'quarterly' ? 3 : 12);
    const cyclePrice = plan.price[cycle];
    return Math.round(((monthlyTotal - cyclePrice) / monthlyTotal * 100));
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Compara y Elige tu Plan</h2>
        <SubscriptionToggle billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map(plan => {
          const isCurrentPlan = currentPlan?.planId === plan.id;
          const savings = calculateSavings(plan, billingCycle);
          const price = plan.price[billingCycle];

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col p-6 rounded-xl border-2 transition-all duration-300 ${isCurrentPlan ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'}`}
            >
              {plan.isPopular && (
                <Badge className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-blue-500 text-white border-blue-500">
                  <Star className="h-3 w-3 mr-1" /> MÁS POPULAR
                </Badge>
              )}
              
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white">{plan.name}</h3>
                
                <div className="text-center my-4">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">${price.toLocaleString('es-MX')}</span>
                  <span className="text-gray-500 dark:text-gray-400">/{billingCycle === 'monthly' ? 'mes' : billingCycle === 'quarterly' ? 'trimestre' : 'año'}</span>
                  {savings > 0 && (
                    <p className="text-sm font-semibold text-green-600 dark:text-green-400 mt-1">Ahorra {savings}%</p>
                  )}
                </div>

                <FeaturesList features={plan.features} />
              </div>
              
              <div className="mt-6">
                {isCurrentPlan ? (
                  <Button variant="outline" className="w-full" disabled>
                    Tu Plan Actual
                  </Button>
                ) : (
                  <Button 
                    className="w-full"
                    variant={plan.isPopular ? 'default' : 'secondary'}
                    onClick={() => handleSelect(plan.id, billingCycle)}
                  >
                    {plan.price.monthly === 0 ? 'Comenzar Gratis' : 'Actualizar Plan'}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default PlanSelector;