export const SPONSOR_PLANS = {
  basico: {
    name: 'Básico',
    price_monthly: 999.00,
    price_quarterly: 2697.00, // 10% descuento
    price_yearly: 9591.00,    // 20% descuento
    features: {
      content_slots: 1,
      content_types: ['card'],
      targeting: 'basic', // Solo por tipo de profesional
      analytics: 'basic',
      priority: 'normal',
      support: 'email'
    }
  },
  
  avanzado: {
    name: 'Avanzado',
    price_monthly: 2499.00,
    price_quarterly: 6747.00,
    price_yearly: 23991.00,
    features: {
      content_slots: 3,
      content_types: ['card', 'banner', 'video'],
      targeting: 'advanced', // Por tipo + ubicación
      analytics: 'advanced',
      priority: 'high',
      support: 'priority',
      featured_placement: true
    }
  }
};