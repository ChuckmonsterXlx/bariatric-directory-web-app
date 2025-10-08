export const companies = [
  {
    id: "comp_1",
    owner_professional_id: 1,
    company_name: "Clínica Bariátrica Integral",
    company_logo: "https://images.unsplash.com/photo-1600880292210-f79b9a7647e2?w=100&h=100&fit=crop",
    company_type: "clinica",
    description: "Somos un equipo multidisciplinario de expertos dedicados al tratamiento integral de la obesidad. Ofrecemos una atención personalizada y de vanguardia para garantizar los mejores resultados a largo plazo para nuestros pacientes.",
    years_established: 10,
    website: "https://clinicabariatricaintegral.com",
    is_active: true,
    staff: [
      { id: "staff_1", professional_id: 1, name: "Dr. Carlos Mendoza", role: "Director Médico y Cirujano Principal", tier: 'platinum' },
      { id: "staff_2", professional_id: 2, name: "Dra. Ana Torres", role: "Nutrióloga Especialista", tier: 'gold' },
      { id: "staff_3", professional_id: 3, name: "Dr. Luis Navarro", role: "Psicólogo Bariatra", tier: 'regular' },
      { id: "staff_4", professional_id: 4, name: "Dra. Sofía Reyes", role: "Anestesióloga", tier: 'gold' },
    ],
    services: [
      { id: "serv_1", service_name: "Paquete de Manga Gástrica", service_description: "Incluye valoración inicial, cirugía, hospitalización y 3 consultas de seguimiento.", price_range: "$130,000 - $160,000 MXN" },
      { id: "serv_2", service_name: "Paquete de Bypass Gástrico", service_description: "Incluye todo lo necesario para tu procedimiento de bypass, con seguimiento anual.", price_range: "$150,000 - $180,000 MXN" },
      { id: "serv_3", service_name: "Seguimiento Multidisciplinario Anual", service_description: "Plan de seguimiento con nuestros especialistas en nutrición, psicología y medicina interna.", price_range: "$15,000 MXN" },
    ],
    locations: [
      { name: "Sede Polanco", address: "Av. Ejército Nacional 613, Polanco, CDMX", lat: 19.435, lng: -99.195 },
      { name: "Sede Santa Fe", address: "Vasco de Quiroga 3900, Lomas de Santa Fe, CDMX", lat: 19.362, lng: -99.274 }
    ]
  }
];