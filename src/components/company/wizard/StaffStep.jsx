import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Search, X, UserPlus } from 'lucide-react';
import useDebounce from '@/hooks/useDebounce';
import { toast } from '@/components/ui/use-toast';
import { professionals } from '@/config/mockData';

const StaffStep = ({ formData, setFormData, professionalId }) => {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (debouncedSearch.length < 3) {
      setResults([]);
      return;
    }
    // Simulate API search
    const filtered = professionals.filter(p => 
        p.id !== professionalId &&
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    setResults(filtered);
  }, [debouncedSearch, professionalId]);

  const addStaff = (professional) => {
    if (formData.staff.find(s => s.professional_id === professional.id)) {
      toast({ title: 'Profesional ya agregado', variant: 'destructive' });
      return;
    }
    setFormData({
      ...formData,
      staff: [...formData.staff, { professional_id: professional.id, name: professional.name, specialty: professional.specialty, role: '' }]
    });
    setSearch('');
    setResults([]);
  };

  const removeStaff = (profId) => {
    setFormData({
      ...formData,
      staff: formData.staff.filter(s => s.professional_id !== profId)
    });
  };

  const updateRole = (profId, role) => {
    const newStaff = formData.staff.map(s => 
      s.professional_id === profId ? { ...s, role } : s
    );
    setFormData({ ...formData, staff: newStaff });
  };

  return (
    <div>
      <Label htmlFor="search_staff" className="text-lg font-semibold">Agregar Miembros del Equipo</Label>
      <p className="text-sm text-muted-foreground mb-4">Busca y agrega a los profesionales que forman parte de tu empresa.</p>
      
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          id="search_staff"
          type="text"
          placeholder="Buscar profesional por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
        {results.length > 0 && (
          <div className="absolute z-10 w-full border bg-white rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
            {results.map(prof => (
              <div key={prof.id} onClick={() => addStaff(prof)} className="p-3 hover:bg-gray-100 cursor-pointer">
                <div className="font-medium">{prof.name}</div>
                <div className="text-sm text-gray-500">{prof.specialty}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="font-semibold">Equipo Agregado:</h3>
        {formData.staff.length === 0 ? (
            <div className="text-center py-6 border-2 border-dashed rounded-lg">
                <UserPlus className="mx-auto h-10 w-10 text-gray-400" />
                <p className="mt-2 text-gray-500">Aún no has agregado a nadie a tu equipo.</p>
            </div>
        ) : (
            formData.staff.map(member => (
              <div key={member.professional_id} className="flex flex-col sm:flex-row gap-3 items-center p-3 border rounded-lg bg-gray-50">
                <div className="flex-1 font-medium">{member.name} <span className="text-sm text-gray-500">({member.specialty})</span></div>
                <Input
                  type="text"
                  placeholder="Rol (ej. Director Médico)"
                  value={member.role}
                  onChange={(e) => updateRole(member.professional_id, e.target.value)}
                  className="bg-white"
                />
                <Button variant="ghost" size="icon" onClick={() => removeStaff(member.professional_id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default StaffStep;