import React from 'react';
import { motion } from 'framer-motion';
import { Building, MapPin, ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const CompanyCard = ({ company, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      className="relative bg-white dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-700/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start space-x-5 mb-5">
        <div className="relative">
          <img
            className="w-24 h-24 rounded-xl object-contain bg-gray-100 p-1 ring-4 ring-white dark:ring-gray-800"
            alt={`Logo de ${company.company_name}`}
            src={company.company_logo}
          />
        </div>
        <div className="flex-1 pt-2">
          <div className="bg-purple-100 text-purple-800 text-xs font-semibold inline-block px-2 py-0.5 rounded-full mb-2">
            EMPRESA
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{company.company_name}</h3>
          <p className="text-purple-600 dark:text-purple-400 font-medium capitalize">{company.company_type.replace('_', ' ')}</p>
          <div className="flex items-center space-x-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="h-4 w-4" />
            <span>{company.locations[0].address.split(',').slice(-3).join(', ')}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-4 text-sm">
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <Users className="h-4 w-4 mr-2" />
          <strong>{company.staff.length}</strong>&nbsp;miembros en el equipo
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 line-clamp-2">{company.description}</p>
      
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex flex-col sm:flex-row gap-2">
        <Button asChild size="sm" className="flex-1">
            <Link to={`/empresa/${company.id}`}>
                Ver Perfil de Empresa <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default React.memo(CompanyCard);