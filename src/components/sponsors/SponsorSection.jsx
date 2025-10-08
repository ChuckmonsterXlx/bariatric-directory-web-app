import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';
import SponsorCard from '@/components/sponsors/SponsorCard';
import { sponsors as allSponsors } from '@/config/sponsors';

const SponsorSection = ({ professionalId, professionalType }) => {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRelevantSponsors();
  }, [professionalId, professionalType]);

  const fetchRelevantSponsors = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      try {
        const relevantSponsors = allSponsors.filter(sponsor => 
          sponsor.subscription_status === 'active' &&
          sponsor.target_professional_types.includes(professionalType)
        );
        setSponsors(relevantSponsors.slice(0, 6)); // Max 6 sponsors
      } catch (error) {
        console.error('Error loading sponsors:', error);
        toast({ title: "Error", description: "No se pudieron cargar los sponsors." });
      } finally {
        setLoading(false);
      }
    }, 500);
  };
  
  const trackEvent = (sponsor, eventType) => {
    // Simulate tracking API call
    console.log(`Tracking event: ${eventType} for sponsor: ${sponsor.company_name} on profile: ${professionalId}`);
    toast({
      title: "Evento Registrado (Simulación)",
      description: `Tipo: ${eventType}, Sponsor: ${sponsor.company_name}`,
    });
  };

  if (loading) {
      return (
        <div className="bg-gray-100 rounded-lg p-6 my-8 animate-pulse">
            <div className="h-6 w-1/3 bg-gray-300 rounded mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="h-48 bg-gray-300 rounded-lg"></div>
                <div className="h-48 bg-gray-300 rounded-lg"></div>
                <div className="h-48 bg-gray-300 rounded-lg"></div>
            </div>
        </div>
      );
  }

  if (sponsors.length === 0) return null;

  return (
    <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="sponsor-section bg-gray-100 border border-gray-200 rounded-2xl p-6 my-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Nuestros Patrocinadores</h3>
          <p className="text-sm text-gray-600">Marcas que apoyan a la comunidad bariátrica</p>
        </div>
        <span className="text-xs text-gray-500">Publicidad</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sponsors.map(sponsor => (
          <SponsorCard
            key={sponsor.id}
            sponsor={sponsor}
            onImpression={() => trackEvent(sponsor, 'impression')}
            onClick={() => trackEvent(sponsor, 'click')}
          />
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          * Los patrocinadores son empresas independientes. CMCOEM no se hace responsable por los productos o servicios ofrecidos.
        </p>
      </div>
    </motion.section>
  );
};

export default SponsorSection;