import React from 'react';
import { MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from '@/components/ui/use-toast';

const SubscriptionRow = ({ sub, onCancel }) => {
  const handleAction = (action, professional) => {
    toast({
      title: `Acción: ${action}`,
      description: `Se ejecutó la acción "${action}" para ${professional}. (Simulación)`,
    });
  };

  const statusConfig = {
    active: { icon: CheckCircle, color: 'text-green-600 dark:text-green-400', label: 'Activa' },
    cancelled: { icon: XCircle, color: 'text-red-600 dark:text-red-400', label: 'Cancelada' },
    pending_payment: { icon: Clock, color: 'text-yellow-600 dark:text-yellow-400', label: 'Pago Pendiente' },
  };
  
  const planColors = {
      Premium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
      Destacado: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      Básico: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  };

  const { icon: StatusIcon, color: statusColor, label: statusLabel } = statusConfig[sub.status] || { icon: Clock, color: 'text-gray-500', label: sub.status };

  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{sub.professional}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <Badge className={`${planColors[sub.plan]}`}>{sub.plan}</Badge>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <div className={`flex items-center ${statusColor}`}>
          <StatusIcon className="h-4 w-4 mr-2" />
          <span className="capitalize">{statusLabel}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">{sub.nextPayment}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">${sub.amount.toLocaleString('es-MX')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleAction('Ver detalles', sub.professional)}>Ver Detalles</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAction('Reembolsar', sub.professional)}>Reembolsar Pago</DropdownMenuItem>
            {sub.status === 'active' && (
              <DropdownMenuItem onClick={() => onCancel(sub.id)} className="text-red-600">Cancelar Suscripción</DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
};

export default SubscriptionRow;