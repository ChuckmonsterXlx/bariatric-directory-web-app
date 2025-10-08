import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Stethoscope, Search, LocateFixed, Briefcase, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from '@/components/ui/use-toast';
import useDebounce from '@/hooks/useDebounce';

const SearchBar = ({ 
  searchParams: initialSearchParams, 
  setSearchParams: setParentParams, 
  specialties = [], 
  companyTypes = [],
  onSearch: parentOnSearch, 
  onGeolocate: parentOnGeolocate,
  isHomePage = false
}) => {
  const navigate = useNavigate();
  const [localParams, setLocalParams] = useState(initialSearchParams || {
    query: '',
    entityType: 'all',
    filterType: '',
  });

  const setSearchParams = isHomePage ? setLocalParams : setParentParams;
  const searchParams = isHomePage ? localParams : initialSearchParams;

  const [internalQuery, setInternalQuery] = useState(searchParams.query);
  const debouncedQuery = useDebounce(internalQuery, 500);

  useEffect(() => {
    if (!isHomePage) {
      setSearchParams(prev => ({...prev, query: debouncedQuery}));
    }
  }, [debouncedQuery, setSearchParams, isHomePage]);
  
  useEffect(() => {
    if (initialSearchParams) {
      setInternalQuery(initialSearchParams.query);
    }
  }, [initialSearchParams]);

  const handleInputChange = (e) => {
    setInternalQuery(e.target.value);
    if (isHomePage) {
      setSearchParams(prev => ({...prev, query: e.target.value}));
    }
  };

  const handleEntityTypeChange = (value) => {
    setSearchParams(prev => ({ ...prev, entityType: value, filterType: '' }));
  };

  const handleFilterTypeChange = (value) => {
    setSearchParams(prev => ({ ...prev, filterType: value === 'all' ? '' : value }));
  };
  
  const handleGeolocateClick = () => {
    if (parentOnGeolocate) {
      parentOnGeolocate();
      toast({
        title: "Buscando tu ubicación...",
        description: "Por favor, permite el acceso a tu ubicación."
      });
    } else {
       toast({
        title: "Función no disponible",
        description: "La geolocalización solo está disponible en la página del directorio.",
        variant: "destructive"
      });
    }
  };

  const handleSearch = () => {
    if (isHomePage) {
      const query = new URLSearchParams({
        query: searchParams.query || '',
        entityType: searchParams.entityType || 'all',
        filterType: searchParams.filterType || '',
      }).toString();
      navigate(`/directorio?${query}`);
    } else if (parentOnSearch) {
      parentOnSearch();
    }
  };

  const filterOptions = searchParams.entityType === 'professional' ? specialties : companyTypes.map(ct => ct.label);
  const filterPlaceholder = searchParams.entityType === 'professional' ? 'Todas las especialidades' : 'Todos los tipos';
  const filterIcon = searchParams.entityType === 'professional' ? <Stethoscope className="h-5 w-5 text-gray-400" /> : <Building className="h-5 w-5 text-gray-400" />;

  return (
    <div className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl shadow-gray-500/10 p-4 -mt-20 relative z-20 border border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        <div className="relative md:col-span-4">
          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Busca por nombre, ciudad, estado..."
            value={internalQuery}
            onChange={handleInputChange}
            className="w-full pl-12 pr-12 py-3 border-none bg-transparent rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={handleGeolocateClick} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors">
            <LocateFixed className="h-5 w-5" />
          </button>
        </div>
        
        <div className="md:col-span-3">
          <Select onValueChange={handleEntityTypeChange} value={searchParams.entityType || "all"}>
            <SelectTrigger className="w-full h-auto py-3 border-none bg-transparent focus:ring-2 focus:ring-blue-500">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-gray-400" />
                <SelectValue placeholder="Buscar en..." />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Profesionales y Empresas</SelectItem>
              <SelectItem value="professional">Solo Profesionales</SelectItem>
              <SelectItem value="company">Solo Empresas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3">
          <Select onValueChange={handleFilterTypeChange} value={searchParams.filterType || "all"} disabled={searchParams.entityType === 'all'}>
            <SelectTrigger className="w-full h-auto py-3 border-none bg-transparent focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
              <div className="flex items-center gap-3">
                {filterIcon}
                <SelectValue placeholder={filterPlaceholder} />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{filterPlaceholder}</SelectItem>
              {filterOptions.map(opt => (
                <SelectItem key={opt} value={opt}>{opt}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="md:col-span-2">
          <Button onClick={handleSearch} size="lg" className="w-full h-auto py-3 text-base">
            <Search className="h-5 w-5 mr-2" />
            Buscar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;