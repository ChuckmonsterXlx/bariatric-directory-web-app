import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building, MapPin, Phone, Users, Server, Globe, Star, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfessionalMap from '@/components/directory/ProfessionalMap';
import { companies } from '@/config/companies';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import CMCOEMVerifiedBadge from '@/components/badges/CMCOEMVerifiedBadge';

const CompanyProfilePage = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);

  useEffect(() => {
    // Simulate fetching company data
    const foundCompany = companies.find(c => c.id === id);
    setCompany(foundCompany);
  }, [id]);

  if (!company) {
    return <div className="text-center py-20">Empresa no encontrada o cargando...</div>;
  }

  return (
    <>
      <Helmet>
        <title>{company.company_name} | Perfil de Empresa CMCOEM</title>
        <meta name="description" content={company.description} />
      </Helmet>

      <div className="bg-gray-50 min-h-screen">
        <header className="relative bg-gradient-to-r from-blue-700 to-purple-800 text-white py-16 md:py-24">
             <div className="absolute inset-0 bg-black opacity-20"></div>
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <img src={company.company_logo} alt={`${company.company_name} logo`} className="w-32 h-32 rounded-xl object-contain bg-white p-2 shadow-2xl" />
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold">{company.company_name}</h1>
                            <p className="text-xl mt-2 opacity-90 capitalize">{company.company_type.replace('_', ' ')}</p>
                        </div>
                    </div>
                </motion.div>
             </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/directorio" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al directorio
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><CardTitle>Acerca de Nosotros</CardTitle></CardHeader>
                        <CardContent><p className="text-gray-700 leading-relaxed">{company.description}</p></CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Server /> Nuestros Servicios</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {company.services.map(service => (
                                <div key={service.id} className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-gray-800">{service.service_name}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{service.service_description}</p>
                                    <p className="text-sm text-green-600 font-medium mt-2">{service.price_range}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-8">
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Users /> Nuestro Equipo</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {company.staff.map(member => (
                                <Link to={`/profesional/${member.professional_id}`} key={member.id} className="block p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                                    <h4 className="font-semibold text-blue-900">{member.name}</h4>
                                    <p className="text-sm text-blue-700">{member.role}</p>
                                    <div className="mt-1"><CMCOEMVerifiedBadge isMember={true} verified={true} tier={member.tier} small /></div>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><MapPin /> Ubicaciones</CardTitle></CardHeader>
                        <CardContent>
                            <div className="h-56 w-full rounded-lg overflow-hidden mb-4">
                                <ProfessionalMap professionals={company.locations} center={company.locations[0]} zoom={12} />
                            </div>
                            {company.locations.map(loc => (
                                <div key={loc.name} className="mb-3">
                                    <p className="font-semibold">{loc.name}</p>
                                    <p className="text-sm text-muted-foreground">{loc.address}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>

      </div>
    </>
  );
};

export default CompanyProfilePage;