import React, { useState } from 'react';
    import { Button } from '@/components/ui/button';
    import { Textarea } from '@/components/ui/textarea';
    import { useToast } from '@/components/ui/use-toast';

    const DescriptionSection = ({ professional, onSave }) => {
      const [description, setDescription] = useState(professional.description || '');
      const [editing, setEditing] = useState(false);
      const { toast } = useToast();

      const handleSave = () => {
        onSave({ description });
        setEditing(false);
        toast({ title: "Descripción guardada", description: "Tu descripción profesional ha sido actualizada." });
      };

      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl">Descripción Profesional</h3>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? 'Cancelar' : 'Editar'}
            </Button>
          </div>
          
          {editing ? (
            <div>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 border rounded-lg min-h-[150px]"
                placeholder="Describe tu experiencia, especialización, filosofía de atención, logros destacados..."
                maxLength={2000}
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">{description.length}/2000 caracteres</span>
                <Button onClick={handleSave}>
                  Guardar Descripción
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-gray-700 whitespace-pre-wrap">
              {description || 'Agrega una descripción profesional para que los pacientes te conozcan mejor.'}
            </p>
          )}
        </div>
      );
    };

    export default DescriptionSection;