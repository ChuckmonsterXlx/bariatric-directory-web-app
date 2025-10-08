import React from 'react';
import { motion } from 'framer-motion';
import { useSubscription } from '@/context/SubscriptionContext';
import CurrentPlanCard from '@/components/subscriptions/CurrentPlanCard';
import UsageStats from '@/components/subscriptions/UsageStats';
import PaymentHistory from '@/components/subscriptions/PaymentHistory';
import BillingSettings from '@/components/subscriptions/BillingSettings';

const SubscriptionDashboard = () => {
  const { subscription, planDetails } = useSubscription();

  // Mock data for usage and payment history
  const usage = {
    locations: 1,
    banners: 1,
    contacts_this_month: 15,
  };

  const paymentHistory = [
    { id: 'inv_1', date: '2025-08-01', amount: 499.00, status: 'Paid', plan: 'Destacado' },
    { id: 'inv_2', date: '2025-07-01', amount: 499.00, status: 'Paid', plan: 'Destacado' },
    { id: 'inv_3', date: '2025-06-01', amount: 499.00, status: 'Paid', plan: 'Destacado' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      <div className="lg:col-span-2 space-y-8">
        <motion.div variants={itemVariants}>
          <CurrentPlanCard subscription={subscription} planDetails={planDetails} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <UsageStats usage={usage} limits={planDetails.limits} />
        </motion.div>
        <motion.div variants={itemVariants}>
          <PaymentHistory payments={paymentHistory} />
        </motion.div>
      </div>
      <div className="lg:col-span-1">
        <motion.div variants={itemVariants}>
          <BillingSettings />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SubscriptionDashboard;