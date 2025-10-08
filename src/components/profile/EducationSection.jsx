import React, { useState } from 'react';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { useToast } from '@/components/ui/use-toast';
    import { PlusCircle, Trash2 } from 'lucide-react';
    
    const EducationSection = ({ professional, onSave }) => {
      const [education, setEducation] = useState(professional.education || []);
      const [editing, setEditing] = useState(false);
      const [newEdu, setNewEdu] = useState({ degree: '', institution: '', start_year: '', end_year: '' });
      const { toast } = useToast();

      const addEducation = () => {
        if (!newEdu.degree || !newEdu.institution || !newEdu.start_year || !newEdu.end_year) {
            toast({ title: "Campos requeridos", description: "Todos los campos son obligatorios para agregar formación.", variant: "destructive" });
            return;
        }
        setEducation([...education, { ...newEdu, id: Date.now() }]);
        setNewEdu({ degree: '', institution: '', start_year: '', end_year: '' });
      };

      const removeEducation = (id) => {
        setEducation(education.filter(edu => edu.id !== id));
      }

      const handleSave = () => {
        onSave({ education: education });
        setEditing(false);
        toast({ title: "Formación guardada", description: "Tu formación académica ha sido actualizada." });
      };

      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl">Formación Académica</h3>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? 'Cancelar' : 'Editar'}
            </Button>
          </div>
          
          {editing ? (
            <div>
              <div className="border-2 border-dashed rounded-lg p-4 mb-4 space-y-3">
                <h4 className="font-medium">Agregar Formación</h4>
                <Input type="text" placeholder="Título Obtenido *" value={newEdu.degree} onChange={(e) => setNewEdu({...newEdu, degree: e.target.value})} />
                <Input type="text" placeholder="Institución *" value={newEdu.institution} onChange={(e) => setNewEdu({...newEdu, institution: e.target.value})} />
                <div className="grid grid-cols-2 gap-2">
                    <Input type="number" placeholder="Año inicio *" value={newEdu.start_year} onChange={(e) => setNewEdu({...newEdu, start_year: e.target.value})} />
                    <Input type="number" placeholder="Año fin *" value={newEdu.end_year} onChange={(e) => setNewEdu({...newEdu, end_year: e.target.value})} />
                </div>
                <Button onClick={addEducation} size="sm"><PlusCircle className="mr-2 h-4 w-4" />Agregar</Button>
              </div>
              
              {education.map(edu => (
                <div key={edu.id} className="p-3 border rounded mb-2 flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{edu.degree}</h4>
                    <p className="text-sm text-gray-600">{edu.institution}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeEducation(edu.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              ))}
              
              <Button onClick={handleSave} className="mt-4">Guardar Formación</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {education.length === 0 ? (
                <p className="text-gray-500">Agrega tu formación académica.</p>
              ) : (
                education.map(edu => (
                  <div key={edu.id} className="border-l-4 border-gray-300 pl-4">
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="text-sm text-gray-700">{edu.institution}</p>
                    <p className="text-xs text-gray-500">{edu.start_year} - {edu.end_year}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      );
    };

    export default EducationSection;