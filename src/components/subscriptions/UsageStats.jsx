import React from 'react';
import UsageBar from '@/components/subscriptions/UsageBar';

const UsageStats = ({ usage, limits }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Uso de Características</h2>
      <div className="space-y-6">
        <UsageBar
          label="Ubicaciones de Consultorio"
          used={usage.locations || 0}
          limit={limits?.max_locations || 1}
        />
        <UsageBar
          label="Banners Promocionales Activos"
          used={usage.banners || 0}
          limit={limits?.banner_slots || 0}
        />
        <UsageBar
          label="Consultas Recibidas (este mes)"
          used={usage.contacts_this_month || 0}
          limit={limits?.contact_forms_per_month || 50}
        />
      </div>
    </div>
  );
};

export default UsageStats;