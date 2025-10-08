export const testimonials = [
  {
    id: "test_1",
    professional_id: 1,
    patient_name: "Ana Sofía R.",
    is_anonymous: false,
    rating: 5,
    title: "¡Mi vida cambió por completo!",
    testimonial_text: "No tengo palabras para agradecer al Dr. Mendoza y su equipo. Desde la primera consulta me sentí en las mejores manos. El profesionalismo y la calidez humana son inigualables. Hoy, a un año de mi cirugía, soy una persona nueva, más saludable y feliz.",
    status: 'approved',
    created_at: "2025-08-15T14:30:00Z"
  },
  {
    id: "test_2",
    professional_id: 1,
    patient_name: "",
    is_anonymous: true,
    rating: 5,
    title: "Excelente profesional y ser humano",
    testimonial_text: "El doctor es sumamente claro en sus explicaciones, te da la confianza que necesitas para tomar una decisión tan importante. El seguimiento postoperatorio es impecable. Lo recomiendo ampliamente.",
    status: 'approved',
    created_at: "2025-07-22T10:00:00Z"
  },
  {
    id: "test_3",
    professional_id: 1,
    patient_name: "Javier L.",
    is_anonymous: false,
    rating: 4,
    title: "Muy buenos resultados, un poco de espera",
    testimonial_text: "Los resultados de la cirugía han sido fantásticos. El único detalle es que a veces hay que esperar un poco para las consultas de seguimiento por la cantidad de pacientes, pero la calidad de la atención lo compensa.",
    status: 'approved',
    created_at: "2025-06-05T18:00:00Z"
  },
  {
    id: "test_4",
    professional_id: 2, // For another professional
    patient_name: "Marisol G.",
    is_anonymous: false,
    rating: 5,
    title: "La mejor nutrióloga",
    testimonial_text: "La Dra. Ana es increíble. Me ha enseñado a comer de forma saludable y deliciosa. Sus planes son personalizados y fáciles de seguir. ¡Indispensable en mi proceso bariátrico!",
    status: 'approved',
    created_at: "2025-09-01T12:00:00Z"
  },
  {
    id: "test_5",
    professional_id: 1,
    patient_name: "Ricardo P.",
    is_anonymous: false,
    rating: 5,
    title: "Atención de primer nivel",
    testimonial_text: "Todo el proceso fue impecable. Instalaciones de primera, un equipo muy coordinado y el Dr. Mendoza siempre al pendiente. Si estás buscando al mejor, ya lo encontraste.",
    status: 'pending', // This one won't be displayed yet
    created_at: "2025-09-10T11:00:00Z"
  }
];