import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// IMPORTANT: Replace with your actual publishable key.
// For now, we use a placeholder. The user will be prompted to provide their key.
const stripePromise = loadStripe('pk_test_51Hh2YVAcbEBYs0A4s2otX9pA9v1a0b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t');

const PaymentProvider = ({ children }) => {
  // In a real app, you might have logic here to dynamically load the stripe promise
  // based on user settings or environment variables.
  return (
    <Elements stripe={stripePromise}>
      {children}
    </Elements>
  );
};

export default PaymentProvider;