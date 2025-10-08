import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ProfileCompletionIndicator from '@/components/profile/ProfileCompletionIndicator';
import DescriptionSection from '@/components/profile/DescriptionSection';
import FocusedOnSection from '@/components/profile/FocusedOnSection';
import ExperienceSection from '@/components/profile/ExperienceSection';
import EducationSection from '@/components/profile/EducationSection';
import NewsSection from '@/components/profile/NewsSection';
import CertificationsEditor from '@/components/profile/CertificationsEditor';

const ProfessionalProfilePage = () => {
  const [professional, setProfessional] = useState({
    id: 1,
    name: "Dr. Carlos Mendoza",
    specialty: "Cirujano Bariátrico",
    professionalType: "cirujano_bariatrico",
    email: "carlos.mendoza@email.com",
    memberSince: "2023-01-15",
    profileStatus: "Aprobado",
    subscription: "Premium + Boost",
    profileViews: 1280,
    contacts: 75,
    hasCompany: true,
    description: "El Dr. Carlos Mendoza es un cirujano bariátrico altamente reconocido con más de 15 años de experiencia en el campo. Se especializa en procedimientos mínimamente invasivos como la manga gástrica y el bypass gástrico.",
    profile_photo: true,
    focused_on: ['Manga Gástrica', 'Bypass Gástrico'],
    experience: [
        { id: 1, position: 'Cirujano Bariátrico Principal', institution: 'Hospital Ángeles', start_date: '2015-01-01', end_date: null, is_current: true, description: 'Líder del departamento de cirugía bariátrica.' },
    ],
    education: [
        { id: 1, degree: 'Médico Cirujano', institution: 'UNAM', start_year: 2000, end_year: 2006 },
    ],
    certifications: [
        { id: 1, name: 'Certificación CMCOEM', file: 'cmcoem.pdf'},
        { id: 2, name: 'Consejo Mexicano de Cirugía General', file: 'cmcg.pdf'},
    ],
    locations: [ { id: 1, name: 'Hospital Ángeles Polanco' }],
    services: [ {id: 1, name: 'Manga Gástrica'}],
    news: []
  });
  
  const isPremiumBoost = professional.subscription === 'Premium + Boost';

  const handleSave = (updatedData) => {
    setProfessional(prev => ({...prev, ...updatedData}));
  };

  return (
    <>
      <Helmet>
        <title>Gestionar Mi Perfil - CMCOEM</title>
        <meta name="description" content="Gestiona tu perfil profesional, actualiza tu información, y mide tu rendimiento en el directorio CMCOEM." />
      </Helmet>

      <div className="min-h-screen bg-gray-100">
        <section className="bg-gradient-to-r from-blue-700 to-purple-700 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-bold">Gestiona tu Perfil</h1>
              <p className="text-xl mt-2 opacity-90">Mantén tu información actualizada para atraer más pacientes.</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <DescriptionSection professional={professional} onSave={(data) => handleSave({ description: data.description })} />
                <FocusedOnSection professional={professional} onSave={(data) => handleSave({ focused_on: data.focused_on })} />
                <ExperienceSection professional={professional} onSave={(data) => handleSave({ experience: data.experience })} />
                <EducationSection professional={professional} onSave={(data) => handleSave({ education: data.education })} />
                <CertificationsEditor professional={professional} onSave={(data) => handleSave({ certifications: data.certifications })} />
                <NewsSection professional={professional} onSave={(data) => handleSave({ news: data.news })} />
              </div>

              <div className="lg:col-span-1 space-y-8">
                <ProfileCompletionIndicator professional={professional} />
                <Card>
                    <CardHeader>
                        <CardTitle>Tu Plan Actual</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Badge className="bg-purple-100 text-purple-800 font-semibold text-lg py-1 px-3">{professional.subscription}</Badge>
                        <p className="text-muted-foreground mt-2">Disfruta de todos los beneficios de tu plan.</p>
                        <Button className="w-full mt-4" asChild><Link to="/mi-suscripcion">Gestionar Suscripción</Link></Button>
                    </CardContent>
                </Card>
                 {isPremiumBoost && (
                  <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                    <CardHeader>
                      <CardTitle className="text-purple-900">Perfil de Empresa</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-purple-800 mb-4">Gestiona el perfil de tu clínica u hospital.</p>
                      <Button asChild className="bg-purple-600 hover:bg-purple-700">
                        <Link to={professional.hasCompany ? "/mi-empresa/gestionar" : "/mi-empresa/crear"}>
                          {professional.hasCompany ? "Gestionar Empresa" : "Crear Empresa"}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}
                 <Button variant="outline" className="w-full" asChild>
                    <Link to={`/profesional/${professional.id}`}>Ver mi Perfil Público</Link>
                  </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProfessionalProfilePage;