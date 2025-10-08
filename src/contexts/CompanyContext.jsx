import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { companies } from '@/config/companies';

const CompanyContext = createContext();

export const useCompany = () => useContext(CompanyContext);

const COMPANY_STORAGE_KEY = 'cmcoem_company_data';

export const CompanyProvider = ({ children }) => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCompany = localStorage.getItem(COMPANY_STORAGE_KEY);
      if (storedCompany) {
        setCompany(JSON.parse(storedCompany));
      } else {
        // Load mock data if no local data exists
        setCompany(companies[0]);
        localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify(companies[0]));
      }
    } catch (error) {
      console.error("Failed to load company data from localStorage", error);
      setCompany(companies[0]);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCompany = useCallback((updatedData) => {
    setCompany(prevCompany => {
      const newCompany = { ...prevCompany, ...updatedData };
      try {
        localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify(newCompany));
        toast({
          title: "¡Empresa actualizada!",
          description: "Los datos de tu empresa se han guardado correctamente.",
        });
      } catch (error) {
        console.error("Failed to save company data to localStorage", error);
        toast({
          title: "Error al guardar",
          description: "No se pudieron guardar los cambios.",
          variant: "destructive",
        });
      }
      return newCompany;
    });
  }, [toast]);

  const createCompany = useCallback((companyData) => {
    const newCompany = {
      id: `comp_${Date.now()}`,
      ...companyData,
    };
    setCompany(newCompany);
    try {
      localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify(newCompany));
      toast({
        title: "¡Empresa Creada!",
        description: `El perfil para "${newCompany.company_name}" ha sido creado exitosamente.`,
      });
    } catch (error) {
      console.error("Failed to create company in localStorage", error);
      toast({
        title: "Error al crear",
        description: "No se pudo crear el perfil de la empresa.",
        variant: "destructive",
      });
    }
    return newCompany;
  }, [toast]);

  const value = {
    company,
    loading,
    updateCompany,
    createCompany,
  };

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  );
};