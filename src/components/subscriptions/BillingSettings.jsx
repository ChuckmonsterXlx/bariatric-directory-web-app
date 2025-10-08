import React from 'react';
import { Button } from '@/components/ui/button';
import { CreditCard, Plus } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const BillingSettings = () => {
  const handleUpdatePayment = () => {
    toast({
      title: 'Actualizar Método de Pago',
      description: 'Esta acción es simulada. Serías redirigido a un portal de pago seguro.',
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Facturación</h2>
      
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Método de Pago</h3>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <CreditCard className="h-8 w-8 text-gray-400 mr-4" />
            <div>
              <p className="font-semibold">Visa terminada en 4242</p>
              <p className="text-sm text-gray-500">Expira 12/2028</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleUpdatePayment}>
            Actualizar
          </Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Dirección de Facturación</h3>
        <div className="text-sm text-gray-600 p-4 border border-gray-200 rounded-lg">
          <p>Dr. Juan Pérez</p>
          <p>Av. Siempre Viva 742</p>
          <p>Springfield, CP 12345</p>
          <p>México</p>
        </div>
      </div>
      
      <Button className="w-full">
        <Plus className="mr-2 h-4 w-4" />
        Añadir Información Fiscal (RFC)
      </Button>
    </div>
  );
};

export default BillingSettings;