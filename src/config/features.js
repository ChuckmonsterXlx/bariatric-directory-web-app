import { ShieldCheck, Users, Award, Microscope } from 'lucide-react';
import React from 'react';

export const whyChooseUsFeatures = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-blue-500" />,
    title: "Profesionales Certificados",
    description: "Todos los especialistas en nuestro directorio han pasado un riguroso proceso de verificación y están certificados por el CMCOEM."
  },
  {
    icon: <Users className="h-10 w-10 text-green-500" />,
    title: "Equipos Multidisciplinarios",
    description: "Encuentra no solo cirujanos, sino también nutriólogos, psicólogos y otros profesionales esenciales para un tratamiento integral."
  },
  {
    icon: <Award className="h-10 w-10 text-purple-500" />,
    title: "Estándares de Excelencia",
    description: "Promovemos la más alta calidad en la práctica de la cirugía bariátrica y metabólica en México, garantizando tu seguridad."
  },
  {
    icon: <Microscope className="h-10 w-10 text-yellow-500" />,
    title: "Innovación y Educación",
    description: "Nuestros miembros están en constante actualización, aplicando las técnicas más avanzadas y seguras en sus procedimientos."
  }
];