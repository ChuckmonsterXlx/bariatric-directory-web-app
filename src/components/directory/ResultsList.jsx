import React from 'react';
import ProfessionalCard from './ProfessionalCard';
import CompanyCard from '@/components/directory/CompanyCard';
import { useInView } from 'react-intersection-observer';
import { Loader2 } from 'lucide-react';

const ResultsList = ({ professionals, loading, hasMore, loadMore }) => {
  const { ref, inView } = useInView({
    threshold: 0,
    onChange: (inView) => {
      if (inView && hasMore && !loading) {
        loadMore();
      }
    }
  });

  if (loading && professionals.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-lg animate-pulse">
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-gray-200"></div>
              <div className="flex-1 space-y-2">
                <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
                <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
                <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!loading && professionals.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
        <div className="text-gray-400 text-6xl mb-4 mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          No se encontraron resultados
        </h3>
        <p className="text-gray-600 max-w-sm mx-auto">
          Intenta ajustar tus filtros de búsqueda o ampliar tu radio de distancia para encontrar más resultados.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {professionals.map((item, index) => (
          item.type === 'company'
            ? <CompanyCard key={`company-${item.id}-${index}`} company={item} index={index} />
            : <ProfessionalCard key={`prof-${item.id}-${index}`} professional={item} index={index} />
        ))}
      </div>
      
      <div ref={ref} className="h-10 flex justify-center items-center">
        {hasMore && loading && <Loader2 className="animate-spin text-blue-600" />}
        {!hasMore && professionals.length > 0 && <p className="text-gray-500">Fin de los resultados.</p>}
      </div>
    </div>
  );
};

export default ResultsList;