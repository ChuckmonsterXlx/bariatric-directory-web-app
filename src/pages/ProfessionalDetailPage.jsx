import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Star, MapPin, Phone, Award, Users, Briefcase, CheckCircle, ArrowLeft, MessageSquare, Calendar, BookOpen, GraduationCap, Sparkles, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfessionalMap from '@/components/directory/ProfessionalMap';
import WhatsAppButton from '@/components/contact/WhatsAppButton';
import SocialLinks from '@/components/directory/SocialLinks';
import CMCOEMVerifiedBadge from '@/components/badges/CMCOEMVerifiedBadge';
import SponsorSection from '@/components/sponsors/SponsorSection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TestimonialsSection from '@/components/testimonials/TestimonialsSection';
import AppointmentBooking from '@/components/appointments/AppointmentBooking';
import ProfessionalBadges from '@/components/badges/ProfessionalBadges';

const mockProfessionalData = {
    id: 1,
    name: "Dr. Carlos Mendoza",
    specialty: "Cirujano Bariátrico",
    professionalType: "cirujano_bariatrico",
    state: "Ciudad de México",
    city: "Polanco",
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    description: "El Dr. Carlos Mendoza es un cirujano bariátrico altamente reconocido con más de 15 años de experiencia en el campo. Se especializa en procedimientos mínimamente invasivos como la manga gástrica y el bypass gástrico. Su enfoque centrado en el paciente asegura un cuidado integral desde la evaluación inicial hasta el seguimiento postoperatorio a largo plazo. Es miembro activo del CMCOEM y ha contribuido a múltiples publicaciones científicas sobre seguridad y eficacia en cirugía bariátrica.",
    isPremium: true,
    planLevel: 2,
    is_cmcoem_member: true,
    cmcoem_member_verified: true,
    membership_tier: 'platinum',
    lat: 19.4326,
    lng: -99.1332,
    patientsAttended: 2500,
    services: ["Manga Gástrica", "Bypass Gástrico", "Cirugía de Revisión", "Balón Intragástrico"],
    whatsapp: "+5215512345678",
    locations: [
      { name: "Hospital Ángeles Polanco", address: "Av. Ejército Nacional Mexicano 613, Polanco, Miguel Hidalgo, 11520 Ciudad de México, CDMX", phone: "+52 55 5252 5252", lat: 19.435, lng: -99.195 }
    ],
    social: {
      website: "https://drcarlosmendoza.com",
      linkedin: "https://linkedin.com/in/drcarlosmendoza",
      instagram: "https://instagram.com/drcarlosmendoza",
    },
    badges: [
        { id: 'b1', code: 'cmcoem_verified', name: 'Socio CMCOEM', icon: '✓', color: '#3b82f6', description: 'Socio verificado y activo del CMCOEM.' },
        { id: 'b2', code: 'top_rated', name: 'Mejor Calificado', icon: '⭐', color: '#f59e0b', description: 'Calificación promedio superior a 4.5 estrellas.' },
        { id: 'b3', code: '1000_patients', name: '1000+ Pacientes', icon: '👥', color: '#8b5cf6', description: 'Ha atendido a más de 1000 pacientes.' },
        { id: 'b4', code: '10_years', name: '10+ Años', icon: '🎖️', color: '#4b5563', description: 'Más de 10 años de experiencia.' },
    ],
    focused_on: ['Manga Gástrica', 'Bypass Gástrico', 'Cirugía Revisional', 'Cirugía Robótica', 'Pacientes con Alto IMC'],
    experience: [
        { id: 1, position: 'Cirujano Bariátrico Principal', institution: 'Hospital Ángeles Pedregal', start_date: '2015-01-01', end_date: null, is_current: true, description: 'Líder del departamento de cirugía bariátrica y metabólica, realizando más de 300 procedimientos anuales.' },
        { id: 2, position: 'Fellow en Cirugía Mínimamente Invasiva', institution: 'Cleveland Clinic, USA', start_date: '2013-07-01', end_date: '2014-12-31', is_current: false, description: 'Especialización en técnicas avanzadas de laparoscopia.' },
    ],
    education: [
        { id: 1, degree: 'Especialidad en Cirugía General', institution: 'UNAM', start_year: 2007, end_year: 2011 },
        { id: 2, degree: 'Médico Cirujano', institution: 'Universidad Panamericana', start_year: 2000, end_year: 2006 },
    ],
    certifications_full: [
        { id: 'c1', name: 'Certificado por el Consejo Mexicano de Cirugía General', organization: 'CMCG', issue_date: '2012-03-01', expiration_date: '2027-03-01' },
        { id: 'c2', name: 'Certificación en Cirugía Robótica Da Vinci', organization: 'Intuitive Surgical', issue_date: '2016-08-15', expiration_date: null },
    ],
    news: [
        { id: 1, title: 'Presentación en el Congreso Mundial de IFSO 2025', content: 'Tuve el honor de presentar nuestros resultados sobre cirugía revisional en el congreso de este año en Viena.', published_at: '2025-09-15T12:00:00Z' },
        { id: 2, title: 'Nuevo equipamiento robótico en nuestro hospital', content: 'Estamos emocionados de anunciar la llegada del nuevo sistema Da Vinci XI, que nos permitirá realizar procedimientos con aún mayor precisión.', published_at: '2025-07-30T10:00:00Z' },
    ],
};

const ProfessionalDetailPage = () => {
  const { id } = useParams();
  const [professional, setProfessional] = useState(null);

  useEffect(() => {
    setProfessional(mockProfessionalData);
  }, [id]);

  if (!professional) {
    return <div>Profesional no encontrado</div>;
  }

  const showSponsors = professional.planLevel <= 2;

  return (
    <>
      <Helmet>
        <title>{professional.name} - {professional.specialty} | CMCOEM</title>
        <meta name="description" content={`Perfil detallado de ${professional.name}, ${professional.specialty} en ${professional.city}, ${professional.state}. Certificado por CMCOEM.`} />
      </Helmet>

      <div className="bg-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/directorio" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al directorio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                  <img className="w-32 h-32 rounded-full object-cover ring-4 ring-blue-500 ring-offset-2" alt={`Foto de ${professional.name}`} src="https://images.unsplash.com/photo-1575383596664-30f4489f9786" />
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between">
                      <div>
                        <h1 className="text-3xl font-bold text-gray-900">{professional.name}</h1>
                        <p className="text-xl text-blue-600 font-medium">{professional.specialty}</p>
                      </div>
                      <div className="mt-2 sm:mt-0"><CMCOEMVerifiedBadge isMember={professional.is_cmcoem_member} verified={professional.cmcoem_member_verified} tier={professional.membership_tier} /></div>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-gray-600">
                      <div className="flex items-center"><MapPin className="h-5 w-5 mr-1 text-gray-400" /> {professional.city}, {professional.state}</div>
                      <div className="flex items-center"><Star className="h-5 w-5 mr-1 text-yellow-400 fill-current" /> {professional.rating} ({professional.reviews} reseñas)</div>
                    </div>
                    <div className="mt-4"><ProfessionalBadges badges={professional.badges} /></div>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                  <Tabs defaultValue="about" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="about"><BookOpen className="mr-2 h-4 w-4" /> Trayectoria</TabsTrigger>
                      <TabsTrigger value="testimonials"><MessageSquare className="mr-2 h-4 w-4" /> Testimonios</TabsTrigger>
                      <TabsTrigger value="booking"><Calendar className="mr-2 h-4 w-4" /> Agendar Cita</TabsTrigger>
                    </TabsList>
                    <TabsContent value="about" className="bg-white rounded-b-2xl rounded-tr-2xl shadow-lg p-8 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acerca de mí</h2>
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{professional.description}</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Sparkles className="text-blue-500" /> Enfocado en</h3>
                            <div className="flex flex-wrap gap-2">
                                {professional.focused_on.map(item => <span key={item} className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1.5 rounded-full">{item}</span>)}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Briefcase className="text-blue-500" /> Experiencia Laboral</h3>
                            <div className="space-y-4">
                            {professional.experience.map(exp => (
                                <div key={exp.id} className="border-l-4 border-blue-500 pl-4">
                                    <p className="font-semibold">{exp.position} en {exp.institution}</p>
                                    <p className="text-sm text-gray-500">{new Date(exp.start_date).getFullYear()} - {exp.is_current ? 'Actualidad' : new Date(exp.end_date).getFullYear()}</p>
                                    <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
                                </div>
                            ))}
                            </div>
                        </div>
                         <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><GraduationCap className="text-blue-500" /> Formación Académica</h3>
                            <div className="space-y-4">
                            {professional.education.map(edu => (
                                <div key={edu.id} className="border-l-4 border-gray-300 pl-4">
                                    <p className="font-semibold">{edu.degree}</p>
                                    <p className="text-sm text-gray-700">{edu.institution}</p>
                                    <p className="text-sm text-gray-500">{edu.start_year} - {edu.end_year}</p>
                                </div>
                            ))}
                            </div>
                        </div>
                         <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Award className="text-blue-500" /> Certificaciones</h3>
                            <div className="space-y-3">
                            {professional.certifications_full.map(cert => (
                                <div key={cert.id}><CheckCircle className="inline-block mr-2 h-5 w-5 text-green-500" />{cert.name} ({cert.organization})</div>
                            ))}
                            </div>
                        </div>
                         <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Newspaper className="text-blue-500" /> Novedades</h3>
                            <div className="space-y-4">
                            {professional.news.map(item => (
                                <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-600 mt-1">{item.content}</p>
                                    <p className="text-xs text-gray-400 mt-2">{new Date(item.published_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            ))}
                            </div>
                        </div>

                    </TabsContent>
                    <TabsContent value="testimonials" className="bg-white rounded-b-2xl rounded-tr-2xl shadow-lg">
                      <TestimonialsSection professionalId={professional.id} />
                    </TabsContent>
                     <TabsContent value="booking" className="bg-white rounded-b-2xl rounded-tr-2xl shadow-lg">
                      <AppointmentBooking professionalId={professional.id} />
                    </TabsContent>
                  </Tabs>
              </motion.div>
              
              {showSponsors && (<SponsorSection professionalId={professional.id} professionalType={professional.professionalType} />)}
              
            </div>

            <div className="lg:col-span-1 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white rounded-2xl shadow-lg p-8 space-y-3">
                 <WhatsAppButton professional={professional} fullWidth={true} />
                 <SocialLinks professional={professional} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Ubicación Principal</h3>
                <div className="h-48 w-full rounded-lg overflow-hidden mb-4"><ProfessionalMap professionals={professional.locations} center={{ lat: professional.locations[0].lat, lng: professional.locations[0].lng }} zoom={14} /></div>
                <p className="font-semibold text-gray-800">{professional.locations[0].name}</p>
                <p className="text-gray-600 text-sm">{professional.locations[0].address}</p>
                <div className="flex items-center mt-2 text-sm text-blue-600"><Phone className="h-4 w-4 mr-2" /><span>{professional.locations[0].phone}</span></div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfessionalDetailPage;