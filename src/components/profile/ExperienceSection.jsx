import React, { useState } from 'react';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Textarea } from '@/components/ui/textarea';
    import { Checkbox } from '@/components/ui/checkbox';
    import { Label } from '@/components/ui/label';
    import { useToast } from '@/components/ui/use-toast';
    import { PlusCircle, Trash2 } from 'lucide-react';
    
    const ExperienceSection = ({ professional, onSave }) => {
      const [experiences, setExperiences] = useState(professional.experience || []);
      const [editing, setEditing] = useState(false);
      const [newExp, setNewExp] = useState({ position: '', institution: '', start_date: '', end_date: '', is_current: false, description: '' });
      const { toast } = useToast();

      const addExperience = () => {
        if (!newExp.position || !newExp.institution || !newExp.start_date) {
            toast({ title: "Campos requeridos", description: "Posición, institución y fecha de inicio son obligatorios.", variant: "destructive" });
            return;
        }
        setExperiences([...experiences, { ...newExp, id: Date.now() }]);
        setNewExp({ position: '', institution: '', start_date: '', end_date: '', is_current: false, description: '' });
      };

      const removeExperience = (id) => {
        setExperiences(experiences.filter(exp => exp.id !== id));
      }

      const handleSave = () => {
        onSave({ experience: experiences });
        setEditing(false);
        toast({ title: "Experiencia guardada", description: "Tu experiencia laboral ha sido actualizada." });
      };

      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl">Experiencia Laboral</h3>
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? 'Cancelar' : 'Editar'}
            </Button>
          </div>
          
          {editing ? (
            <div>
              <div className="border-2 border-dashed rounded-lg p-4 mb-4 space-y-3">
                <h4 className="font-medium">Agregar Nueva Experiencia</h4>
                <Input type="text" placeholder="Posición *" value={newExp.position} onChange={(e) => setNewExp({...newExp, position: e.target.value})} />
                <Input type="text" placeholder="Institución *" value={newExp.institution} onChange={(e) => setNewExp({...newExp, institution: e.target.value})} />
                <div className="grid grid-cols-2 gap-2">
                    <div><Label>Fecha de inicio</Label><Input type="date" value={newExp.start_date} onChange={(e) => setNewExp({...newExp, start_date: e.target.value})} /></div>
                    <div><Label>Fecha de fin</Label><Input type="date" value={newExp.end_date} onChange={(e) => setNewExp({...newExp, end_date: e.target.value})} disabled={newExp.is_current} /></div>
                </div>
                <div className="flex items-center gap-2"><Checkbox id="is_current_exp" checked={newExp.is_current} onCheckedChange={(checked) => setNewExp({...newExp, is_current: checked, end_date: checked ? '' : newExp.end_date})} /><Label htmlFor="is_current_exp">Trabajo actual</Label></div>
                <Textarea placeholder="Descripción (opcional)" value={newExp.description} onChange={(e) => setNewExp({...newExp, description: e.target.value})} rows={2} />
                <Button onClick={addExperience} size="sm"><PlusCircle className="mr-2 h-4 w-4" />Agregar</Button>
              </div>
              
              {experiences.map(exp => (
                <div key={exp.id} className="p-3 border rounded mb-2 flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{exp.position}</h4>
                    <p className="text-sm text-gray-600">{exp.institution}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeExperience(exp.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              ))}
              
              <Button onClick={handleSave} className="mt-4">Guardar Experiencia</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {experiences.length === 0 ? (
                <p className="text-gray-500">Agrega tu experiencia laboral para generar más confianza.</p>
              ) : (
                experiences.map(exp => (
                  <div key={exp.id} className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold">{exp.position}</h4>
                    <p className="text-sm text-gray-700">{exp.institution}</p>
                    <p className="text-xs text-gray-500">{new Date(exp.start_date).getFullYear()} - {exp.is_current ? 'Actualidad' : (exp.end_date && new Date(exp.end_date).getFullYear())}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      );
    };

    export default ExperienceSection;