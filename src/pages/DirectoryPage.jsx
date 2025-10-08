import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { List, Map, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import useGeolocation from '@/hooks/useGeolocation';
import useProfessionalsSearch from '@/hooks/useProfessionalsSearch';
import SearchBar from '@/components/directory/SearchBar';
import AdvancedFilters from '@/components/directory/AdvancedFilters';
import ResultsList from '@/components/directory/ResultsList';
import ProfessionalMap from '@/components/directory/ProfessionalMap';
import { servicesCatalog } from '@/config/professionalServices';
import { companies } from '@/config/companies';

const DirectoryPage = () => {
  const [view, setView] = useState('list');
  const [showFilters, setShowFilters] = useState(false);
  const [mapCenter, setMapCenter] = useState(null);
  const [mapZoom, setMapZoom] = useState(5);
  
  const [searchParams, setSearchParams] = useState({
    query: '',
    entityType: 'all', // 'all', 'professional', 'company'
    filterType: '', // specialty or company_type
    distance: 101,
    location: null,
  });

  const { location: userLocation, error: geoError } = useGeolocation();
  const { results, loading, hasMore, loadMore, performSearch } = useProfessionalsSearch();

  const allSpecialties = Object.keys(servicesCatalog).map(key => 
    key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  );
  
  const companyTypes = [...new Set(companies.map(c => c.company_type))].map(type => ({
    value: type,
    label: type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')
  }));

  const triggerSearch = useCallback(() => {
    performSearch(searchParams, userLocation);
  }, [performSearch, searchParams, userLocation]);

  useEffect(() => {
    triggerSearch();
  }, [triggerSearch]);

  useEffect(() => {
    if (userLocation && !searchParams.location) {
      setMapCenter(userLocation);
      setMapZoom(10);
    }
  }, [userLocation, searchParams.location]);

  const handleSearch = () => {
    triggerSearch();
    toast({ title: `Búsqueda actualizada...` });
  };

  const handleGeolocate = () => {
    if (geoError) {
      toast({ title: "Error de Geolocalización", description: geoError, variant: "destructive" });
      return;
    }
    if (userLocation) {
      const newParams = { ...searchParams, location: userLocation, query: "Cerca de mí" };
      setSearchParams(newParams);
      setMapCenter(userLocation);
      setMapZoom(12);
      performSearch(newParams, userLocation);
      toast({ title: "Ubicación encontrada", description: "Mostrando profesionales cerca de ti." });
    }
  };

  const handleApplyFilters = () => {
    triggerSearch();
    toast({ title: "Filtros aplicados" });
    if (window.innerWidth < 1024) {
      setShowFilters(false);
    }
  };
  
  const handleClearFilters = () => {
    const clearedParams = { query: '', entityType: 'all', filterType: '', distance: 101, location: null };
    setSearchParams(clearedParams);
    performSearch(clearedParams, userLocation);
    toast({ title: "Filtros limpiados" });
  }

  return (
    <>
      <Helmet>
        <title>Directorio de Profesionales y Empresas - CMCOEM</title>
        <meta name="description" content="Busca y encuentra profesionales y empresas certificadas en cirugía bariátrica, nutrición y psicología especializada en obesidad cerca de ti." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 pb-24 pt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-white mb-4">
              Encuentra a tu especialista
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-xl text-white/90 max-w-3xl mx-auto">
              Busca en nuestro directorio de profesionales y empresas certificadas por CMCOEM.
            </motion.p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar 
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            specialties={allSpecialties}
            companyTypes={companyTypes}
            onSearch={handleSearch}
            onGeolocate={handleGeolocate}
          />
        </div>

        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-2"/>
                  Filtros
                </Button>
                <p className="text-gray-600 text-sm hidden sm:block">Mostrando {results.length} resultados...</p>
              </div>

              <div className="flex items-center gap-2 p-1 bg-gray-200 rounded-lg">
                <Button size="sm" variant={view === 'list' ? 'default' : 'ghost'} onClick={() => setView('list')}>
                  <List className="h-4 w-4 mr-2"/> Lista
                </Button>
                <Button size="sm" variant={view === 'map' ? 'default' : 'ghost'} onClick={() => setView('map')}>
                  <Map className="h-4 w-4 mr-2"/> Mapa
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <motion.div 
                className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden'} lg:block`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: showFilters || window.innerWidth >= 1024 ? 1 : 0, x: showFilters || window.innerWidth >= 1024 ? 0 : -20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <AdvancedFilters 
                  searchParams={searchParams}
                  setSearchParams={setSearchParams}
                  onApply={handleApplyFilters} 
                  onClear={handleClearFilters}
                />
              </motion.div>
              
              <div className={showFilters && window.innerWidth < 1024 ? 'hidden' : 'lg:col-span-3 col-span-1'}>
                {view === 'list' ? (
                  <ResultsList professionals={results} loading={loading} hasMore={hasMore} loadMore={loadMore} />
                ) : (
                  <div className="h-[600px] lg:h-full w-full sticky top-24">
                    <ProfessionalMap professionals={results} center={mapCenter} zoom={mapZoom}/>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DirectoryPage;