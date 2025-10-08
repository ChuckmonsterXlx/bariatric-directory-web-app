import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, XCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const CurrentPlanCard = ({ subscription, planDetails }) => {
  const navigate = useNavigate();

  const handleCancelSubscription = () => {
    toast({
      title: 'Cancelación de Suscripción',
      description: 'Esta acción es simulada. En una aplicación real, esto iniciaría el proceso de cancelación.',
      variant: 'destructive',
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tu Plan Actual</h2>
          <p className="text-gray-600">Gestiona tu suscripción y ve tu uso.</p>
        </div>
        <Badge variant={planDetails.isPopular ? 'default' : 'secondary'} className="mt-4 sm:mt-0 flex items-center gap-2 bg-blue-100 text-blue-800 border-blue-200">
          <Star className="h-4 w-4 text-blue-600" />
          {planDetails.name}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-8">
        <div>
          <p className="text-sm text-gray-500">Estado</p>
          <p className="font-semibold text-green-600 capitalize">{subscription.status}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Próximo Cobro</p>
          <p className="font-semibold text-gray-800">{subscription.nextBillingDate}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Ciclo</p>
          <p className="font-semibold text-gray-800 capitalize">{subscription.billingCycle}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={() => navigate('/suscripcion')} className="w-full sm:w-auto flex-1">
          Actualizar Plan
        </Button>
        <Button variant="destructive" onClick={handleCancelSubscription} className="w-full sm:w-auto flex-1">
          <XCircle className="mr-2 h-4 w-4" />
          Cancelar Suscripción
        </Button>
      </div>
    </div>
  );
};

export default CurrentPlanCard;