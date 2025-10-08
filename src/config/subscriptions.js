export const SUBSCRIPTION_PLANS = {
  sencillo: {
    id: 'plan_sencillo',
    name: 'Sencillo',
    level: 1,
    cmcoem_required: false,
    isPopular: false,
    price: {
      monthly: 0,
      quarterly: 0,
      yearly: 0
    },
    features: [
      "Perfil básico en el directorio",
      "1 ubicación de consultorio",
      "Hasta 3 fotos de perfil",
      "Límite de 50 contactos por mes",
      "Analíticas básicas de visitas",
      "Soporte estándar por email"
    ],
    limits: {
      max_locations: 1,
      banner_slots: 0,
      priority_listing: false,
      analytics: 'basic',
      badge: null,
      support_level: 'standard',
      company_profile: false,
      profile_photos: 3,
      social_links: 5,
      contact_forms_per_month: 50
    },
    description: 'Perfil básico gratuito para todos los profesionales.'
  },
  
  premium: {
    id: 'plan_premium',
    name: 'Premium',
    level: 2,
    cmcoem_required: true,
    isPopular: true,
    price: {
      monthly: 799.00,
      quarterly: 2157.00, // 10% off
      yearly: 7671.00     // 20% off
    },
    cmcoem_discount: {
      monthly: 15,
      quarterly: 20,
      yearly: 25
    },
    features: [
      "Todo en Sencillo, más:",
      "Hasta 5 ubicaciones",
      "10 fotos de perfil y galería",
      "Posicionamiento prioritario en búsquedas",
      "3 banners promocionales",
      "Analíticas avanzadas",
      "Badge 'Premium'",
      "Soporte prioritario"
    ],
    limits: {
      max_locations: 5,
      banner_slots: 3,
      priority_listing: true,
      analytics: 'advanced',
      badge: 'premium',
      support_level: 'priority',
      company_profile: false,
      profile_photos: 10,
      social_links: 999,
      contact_forms_per_month: 200
    },
    description: 'Plan avanzado exclusivo para socios CMCOEM verificados.'
  },
  
  premium_boost: {
    id: 'plan_premium_boost',
    name: 'Premium + Boost',
    level: 3,
    cmcoem_required: true,
    isPopular: false,
    price: {
      monthly: 1499.00,
      quarterly: 4047.00, // 10% off
      yearly: 14391.00    // 20% off
    },
    cmcoem_discount: {
      monthly: 15,
      quarterly: 20,
      yearly: 25
    },
    features: [
      "Todo en Premium, más:",
      "Ubicaciones ilimitadas",
      "20 fotos y videos",
      "Máxima prioridad y sección destacada",
      "5 banners promocionales",
      "Crear perfiles de empresa/clínica",
      "Badge 'Premium+Boost'",
      "Soporte VIP 24/7"
    ],
    limits: {
      max_locations: 999,
      banner_slots: 5,
      priority_listing: 'highest',
      analytics: 'premium',
      badge: 'premium_boost',
      support_level: 'vip',
      company_profile: true,
      profile_photos: 20,
      social_links: 999,
      contact_forms_per_month: 999
    },
    description: 'Plan máximo con perfiles de empresa y funciones exclusivas.'
  }
};