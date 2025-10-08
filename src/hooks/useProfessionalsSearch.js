import { useState, useCallback } from 'react';
import { professionals } from '@/config/mockData';
import { companies } from '@/config/companies';

const useProfessionalsSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const performSearch = useCallback(async (params, userLocation) => {
    setLoading(true);
    setPage(1);

    await new Promise(resolve => setTimeout(resolve, 500));

    let professionalResults = [...professionals];
    let companyResults = [...companies].map(c => ({ ...c, type: 'company' }));

    // Filter by query
    if (params.query && params.query.toLowerCase() !== "cerca de mí") {
      const query = params.query.toLowerCase();
      professionalResults = professionalResults.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.state.toLowerCase().includes(query)
      );
      companyResults = companyResults.filter(c =>
        c.company_name.toLowerCase().includes(query) ||
        c.locations.some(l => l.address.toLowerCase().includes(query))
      );
    }

    // Filter by specialty or company type
    if (params.filterType) {
      if (params.entityType === 'professional') {
        const specialtyKey = params.filterType.toLowerCase().replace(/ /g, '_');
        professionalResults = professionalResults.filter(p => p.specialty.toLowerCase().replace(/ /g, '_') === specialtyKey);
      } else if (params.entityType === 'company') {
        const companyTypeKey = params.filterType.toLowerCase().replace(/ /g, '_');
        companyResults = companyResults.filter(c => c.company_type === companyTypeKey);
      }
    }

    let combinedResults = [];
    if (params.entityType === 'all') {
      combinedResults = [...companyResults, ...professionalResults];
    } else if (params.entityType === 'professional') {
      combinedResults = professionalResults;
    } else if (params.entityType === 'company') {
      combinedResults = companyResults;
    }
    
    const newResults = combinedResults.slice(0, 10);
    setResults(newResults);
    setHasMore(combinedResults.length > 10);
    setLoading(false);
  }, []);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    const nextPage = page + 1;
    
    const allMockData = [...companies.map(c => ({ ...c, type: 'company' })), ...professionals];
    const moreResults = allMockData.slice(page * 10, nextPage * 10);

    await new Promise(resolve => setTimeout(resolve, 500));

    if (moreResults.length > 0) {
      setResults(prev => [...prev, ...moreResults]);
      setPage(nextPage);
    } else {
      setHasMore(false);
    }
    setLoading(false);
  }, [loading, hasMore, page]);

  return { results, loading, hasMore, loadMore, performSearch };
};

export default useProfessionalsSearch;