import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Star, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const FeatureItem = ({ text }) => (
  <li className="flex items-start">
    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
    <span className="text-gray-700">{text}</span>
  </li>
);

const PlanCard = ({ plan, billingCycle, professionalDetails }) => {
  const navigate = useNavigate();
  const isCMCOEMMember = professionalDetails?.cmcoem_member_verified || false;

  const calculatePrice = (plan, cycle) => {
    if (plan.price[cycle] === 0) return 0;
    
    let price = plan.price[cycle];
    
    if (isCMCOEMMember && plan.cmcoem_discount) {
      const discount = plan.cmcoem_discount[cycle] / 100;
      price = price * (1 - discount);
    }
    
    return price;
  };

  const canAccessPlan = (plan) => {
    if (!plan.cmcoem_required) return true;
    return isCMCOEMMember;
  };

  const price = calculatePrice(plan, billingCycle);
  const canAccess = canAccessPlan(plan);

  const handleSelectPlan = () => {
    if (!canAccess) {
      toast({
        title: "Acceso Restringido",
        description: "Este plan es exclusivo para socios CMCOEM verificados.",
        variant: "destructive",
      });
      return;
    }
    
    if (price === 0) {
        toast({
            title: `Plan ${plan.name} activado`,
            description: "Has comenzado con el plan gratuito.",
        });
        return;
    }
    
    const stripePk = prompt("Por favor, introduce tu Clave Publicable de Stripe para continuar:");

    if (stripePk) {
        navigate(`/checkout?plan=${plan.id}&cycle=${billingCycle}&price=${price}&stripe_pk=${stripePk}`);
    } else {
        toast({
            title: "Acción cancelada",
            description: "Se necesita una clave de Stripe para proceder al pago.",
            variant: "destructive",
        });
    }
  };

  return (
    <motion.div
      className={`relative flex flex-col w-full p-8 rounded-2xl border-2 bg-white shadow-lg transition-all duration-300 ${plan.isPopular ? 'border-blue-500 scale-105' : 'border-gray-200'} ${!canAccess ? 'opacity-60 bg-gray-50' : ''}`}
      whileHover={canAccess ? { y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' } : {}}
    >
      {plan.isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <div className="bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
            <Star size={14} />
            MÁS POPULAR
          </div>
        </div>
      )}
      
      {plan.level === 3 && (
         <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
            <Star size={14} />
            EXCLUSIVO
          </div>
        </div>
      )}

      <div className="flex-grow">
        <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
        <p className="text-gray-600 mt-2 h-10">{plan.description}</p>

        <div className="my-8 text-center">
            {price === 0 ? (
                <span className="text-5xl font-extrabold text-gray-900">Gratis</span>
            ) : (
                <>
                    <span className="text-5xl font-extrabold text-gray-900">${price.toLocaleString('es-MX', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    <span className="text-gray-500">/{billingCycle === 'monthly' ? 'mes' : billingCycle === 'quarterly' ? 'trimestre' : 'año'}</span>
                </>
            )}
            {isCMCOEMMember && plan.cmcoem_discount && <p className="text-xs text-green-600 font-semibold mt-1">Precio con descuento CMCOEM</p>}
        </div>

        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <FeatureItem key={index} text={feature} />
          ))}
        </ul>
      </div>

      <div className="mt-10">
        {canAccess ? (
            <Button
              onClick={handleSelectPlan}
              className={`w-full text-lg py-3 ${plan.isPopular ? '' : 'bg-gray-800 hover:bg-gray-900'}`}
              variant={plan.isPopular ? 'default' : 'secondary'}
            >
              {price === 0 ? 'Comenzar Ahora' : 'Seleccionar Plan'}
            </Button>
        ) : (
            <>
             <Button disabled className="w-full text-lg py-3 bg-gray-300 cursor-not-allowed">
                <Lock className="mr-2 h-4 w-4"/> No Disponible
             </Button>
             <p className="text-xs text-center mt-2 text-red-600 font-medium">Requiere membresía CMCOEM verificada</p>
            </>
        )}
      </div>
    </motion.div>
  );
};

export default PlanCard;