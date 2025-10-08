import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import WhatsAppButton from '@/components/contact/WhatsAppButton';
import CMCOEMVerifiedBadge from '@/components/badges/CMCOEMVerifiedBadge';

const ProfessionalCard = ({ professional, index }) => {

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      className={`relative bg-white dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${
        professional.isPremium ? 'border-yellow-400/50 dark:border-yellow-400/30' : ''
      }`}
    >
      <div className="absolute top-4 right-4 z-10">
        <CMCOEMVerifiedBadge isMember={professional.is_cmcoem_member} verified={professional.cmcoem_member_verified} tier={professional.membership_tier} />
      </div>

      <div className="flex items-start space-x-5 mb-5">
        <div className="relative">
          <img
            className="w-24 h-24 rounded-full object-cover ring-4 ring-white dark:ring-gray-800"
            alt={`Foto de ${professional.name}`}
           src="https://images.unsplash.com/photo-1575383596664-30f4489f9786" />
           {professional.isPremium && (
             <div className="absolute -bottom-1 -right-1 bg-yellow-400 p-1.5 rounded-full text-yellow-900 shadow-md">
                <Star size={14} />
             </div>
           )}
        </div>
        <div className="flex-1 pt-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white pr-24">{professional.name}</h3>
          <p className="text-blue-600 dark:text-blue-400 font-medium">{professional.specialty}</p>
          <div className="flex items-center space-x-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="h-4 w-4" />
            <span>{professional.city}, {professional.state}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-4 text-sm">
        <div className="flex items-center">
          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
          <span className="text-gray-900 dark:text-white font-bold">{professional.rating}</span>
          <span className="text-gray-500 dark:text-gray-400 ml-1">({professional.reviews} reseñas)</span>
        </div>
        <div className="text-gray-600 dark:text-gray-300">
          <strong>{professional.experience}</strong> de experiencia
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 line-clamp-2">{professional.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-5">
        {professional.certifications && professional.certifications.slice(0,2).map(cert => (
            <span key={cert} className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold px-2.5 py-1 rounded-full">{cert}</span>
        ))}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex flex-col sm:flex-row gap-2">
        <Button asChild size="sm" variant="outline" className="flex-1">
            <Link to={`/profesional/${professional.id}`}>
                Ver Perfil <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
        <div className="flex-1">
          <WhatsAppButton professional={professional} fullWidth={true} />
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(ProfessionalCard);