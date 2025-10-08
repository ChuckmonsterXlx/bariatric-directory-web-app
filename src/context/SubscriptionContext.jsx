import React, { createContext, useState, useContext, useMemo } from 'react';
import { SUBSCRIPTION_PLANS } from '@/config/subscriptions';

const SubscriptionContext = createContext();

export const SubscriptionProvider = ({ children }) => {
  // Mock data for the user's current subscription.
  // In a real app, this would be fetched from an API upon login.
  const [subscription, setSubscription] = useState({
    planId: 'sencillo', // 'sencillo', 'premium', 'premium_boost'
    status: 'active', // 'active', 'cancelled', 'expired'
    nextBillingDate: 'N/A',
    billingCycle: 'monthly',
  });

  const planDetails = useMemo(() => {
    return Object.values(SUBSCRIPTION_PLANS).find(p => p.id === `plan_${subscription.planId}`) || SUBSCRIPTION_PLANS.sencillo;
  }, [subscription.planId]);

  const value = {
    subscription,
    setSubscription,
    planDetails,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};