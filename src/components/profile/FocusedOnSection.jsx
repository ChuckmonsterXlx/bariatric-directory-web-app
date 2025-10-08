import React, { useState } from 'react';
    import { Button } from '@/components/ui/button';
    import { Checkbox } from '@/components/ui/checkbox';
    import { Label } from '@/components/ui/label';
    import { useToast } from '@/components/ui/use-toast';

    const FOCUSED_ON_OPTIONS = {
      cirujano_bariatrico: ['Manga Gástrica', 'Bypass Gástrico', 'Cirugía Revisional', 'Manga Gástrica con SADI', 'Bypass de Una Anastomosis', 'Procedimientos Mínimamente Invasivos', 'Cirugía Robótica', 'Pacientes con Alto IMC', 'Adolescentes y Jóvenes'],
      nutriologo: ['Nutrición Pre-quirúrgica', 'Nutrición Post-quirúrgica', 'Manejo de Deficiencias', 'Planes de Alimentación', 'Nutrición Deportiva', 'Control de Peso a Largo Plazo'],
      psicologo: ['Evaluación Pre-quirúrgica', 'Terapia Post-operatoria', 'Trastornos Alimenticios', 'Ansiedad y Depresión', 'Manejo de Emociones', 'Terapia de Grupo'],
      fisioterapeuta: ['Rehabilitación Post-quirúrgica', 'Fortalecimiento Muscular', 'Movilidad y Flexibilidad', 'Ejercicio Terapéutico', 'Prevención de Lesiones'],
    };

    const FocusedOnSection = ({ professional, onSave }) => {
      const [focused, setFocused] = useState(professional.focused_on || []);
      const [editing, setEditing] = useState(false);
      const options = FOCUSED_ON_OPTIONS[professional.professionalType] || [];
      const { toast } = useToast();

      const handleSave = () => {
        onSave({ focused_on: focused });
        setEditing(false);
        toast({ title: "Áreas de enfoque guardadas", description: "Tu perfil ha sido actualizado." });
      };
      
      const handleCheckboxChange = (option, checked) => {
        if (checked) {
          setFocused([...focused, option]);
        } else {
          setFocused(focused.filter(f => f !== option));
        }
      };

      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl">Enfocado en</h3>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? 'Cancelar' : 'Editar'}
            </Button>
          </div>
          
          {editing ? (
            <div>
              <p className="text-sm text-gray-600 mb-3">Selecciona tus áreas de enfoque principal:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {options.map(option => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox id={option} checked={focused.includes(option)} onCheckedChange={(checked) => handleCheckboxChange(option, checked)} />
                    <Label htmlFor={option} className="cursor-pointer">{option}</Label>
                  </div>
                ))}
              </div>
              <Button onClick={handleSave} className="mt-6">
                Guardar Áreas de Enfoque
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {focused.length === 0 ? (
                <p className="text-gray-500">Agrega tus áreas de enfoque para destacar en el directorio.</p>
              ) : (
                focused.map(item => (
                  <span key={item} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {item}
                  </span>
                ))
              )}
            </div>
          )}
        </div>
      );
    };

    export default FocusedOnSection;