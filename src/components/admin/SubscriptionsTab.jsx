import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import SubscriptionRow from '@/components/admin/subscriptions/SubscriptionRow';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';

const SubscriptionsTab = ({ subscriptions, onSubscriptionsChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleCancelSubscription = (subId) => {
    const updatedSubscriptions = subscriptions.map(s => 
      s.id === subId ? { ...s, status: 'cancelled' } : s
    );
    onSubscriptionsChange(updatedSubscriptions);
    const sub = subscriptions.find(s => s.id === subId);
    toast({
      title: "Suscripción Cancelada",
      description: `La suscripción de ${sub.professional} ha sido cancelada.`,
      variant: 'destructive'
    });
  };

  const filteredSubscriptions = useMemo(() => subscriptions.filter(sub => 
    sub.professional.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.plan.toLowerCase().includes(searchTerm.toLowerCase())
  ), [subscriptions, searchTerm]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Gestión de Suscripciones</CardTitle>
              <CardDescription>Supervisa y administra todas las suscripciones de los profesionales.</CardDescription>
            </div>
            <div className="flex w-full sm:w-auto space-x-2">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input 
                        type="text" 
                        placeholder="Buscar por profesional o plan..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <Button variant="outline" onClick={() => toast({ title: "🚧 Función no implementada" })}>
                    <Filter className="mr-2 h-4 w-4" />
                    Filtros
                </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Profesional</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Plan</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Estado</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Próximo Pago</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Monto</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredSubscriptions.map((sub) => (
                  <SubscriptionRow key={sub.id} sub={sub} onCancel={handleCancelSubscription} />
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SubscriptionsTab;