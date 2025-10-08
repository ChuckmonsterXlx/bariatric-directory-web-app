import React from 'react';
import { motion } from 'framer-motion';

const SubscriptionToggle = ({ billingCycle, setBillingCycle }) => {
  const cycles = [
    { id: 'monthly', label: 'Mensual' },
    { id: 'quarterly', label: 'Trimestral', discount: '10%' },
    { id: 'yearly', label: 'Anual', discount: '20%' },
  ];

  return (
    <div className="relative flex items-center p-1 bg-gray-200/70 rounded-full backdrop-blur-sm border border-gray-300/50">
      {cycles.map((cycle) => (
        <button
          key={cycle.id}
          onClick={() => setBillingCycle(cycle.id)}
          className={`relative z-10 px-4 py-2 rounded-full text-sm font-medium transition-colors w-32 ${
            billingCycle === cycle.id ? 'text-white' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {cycle.label}
          {cycle.id !== 'monthly' && (
            <span className={`absolute -top-2.5 right-1.5 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ${cycle.id === 'quarterly' ? 'bg-green-500' : 'bg-red-500'}`}>
              {cycle.discount} OFF
            </span>
          )}
        </button>
      ))}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute inset-0 h-full bg-blue-600 rounded-full z-0"
        style={{
          width: '128px',
          left: `${cycles.findIndex(c => c.id === billingCycle) * 128}px`,
        }}
      />
    </div>
  );
};

export default SubscriptionToggle;