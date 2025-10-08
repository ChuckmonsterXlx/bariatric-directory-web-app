import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { professionalTypes } from '@/config/professionalTypes';
import { SPONSOR_PLANS } from '@/config/sponsorPlans';

const SponsorFormModal = ({ isOpen, onClose, onSave, sponsor }) => {
  const isEditing = !!sponsor;
  const [formData, setFormData] = useState({
    company_name: '',
    company_logo: '',
    company_description: '',
    website_url: '',
    sponsor_category: '',
    sponsor_plan: 'basico',
    target_professional_types: [],
    content: [{
      content_type: 'card',
      title: '',
      description: '',
      media_url: '',
      call_to_action_text: ''
    }],
    current_period_end: ''
  });

  useEffect(() => {
    if (isEditing) {
      setFormData({
        ...sponsor,
        content: sponsor.content?.length > 0 ? sponsor.content : [{ content_type: 'card', title: '', description: '', media_url: '', call_to_action_text: '' }],
      });
    } else {
      setFormData({
        company_name: '',
        company_logo: '',
        company_description: '',
        website_url: '',
        sponsor_category: '',
        sponsor_plan: 'basico',
        target_professional_types: [],
        content: [{
          content_type: 'card',
          title: '',
          description: '',
          media_url: '',
          call_to_action_text: ''
        }],
        current_period_end: ''
      });
    }
  }, [sponsor, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      content: [{ ...prev.content[0], [name]: value }]
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (value) => {
    setFormData(prev => ({ ...prev, target_professional_types: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar Sponsor' : 'Añadir Nuevo Sponsor'}</DialogTitle>
          <DialogDescription>
            {isEditing ? `Modifica los detalles de ${sponsor.company_name}.` : 'Completa el formulario para añadir un nuevo sponsor.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-6 py-4">
          <fieldset className="grid gap-3 border p-4 rounded-lg">
            <legend className="text-sm font-medium px-1">Información de la Empresa</legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company_name">Nombre</Label>
                <Input id="company_name" name="company_name" value={formData.company_name} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="company_logo">URL del Logo</Label>
                <Input id="company_logo" name="company_logo" value={formData.company_logo} onChange={handleChange} />
              </div>
            </div>
            <div>
              <Label htmlFor="company_description">Descripción</Label>
              <Textarea id="company_description" name="company_description" value={formData.company_description} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="website_url">Sitio Web</Label>
              <Input id="website_url" name="website_url" value={formData.website_url} onChange={handleChange} />
            </div>
          </fieldset>

          <fieldset className="grid gap-3 border p-4 rounded-lg">
            <legend className="text-sm font-medium px-1">Detalles del Patrocinio</legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sponsor_category">Categoría</Label>
                <Input id="sponsor_category" name="sponsor_category" value={formData.sponsor_category} onChange={handleChange} placeholder="Ej: suplementos, equipo_medico" />
              </div>
              <div>
                <Label htmlFor="sponsor_plan">Plan</Label>
                <Select value={formData.sponsor_plan} onValueChange={(v) => handleSelectChange('sponsor_plan', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(SPONSOR_PLANS).map(planKey => (
                      <SelectItem key={planKey} value={planKey} className="capitalize">{SPONSOR_PLANS[planKey].name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="target_professional_types">Mostrar en perfiles de:</Label>
              <Select value={formData.target_professional_types} onValueChange={handleMultiSelectChange}>
                <SelectTrigger><SelectValue placeholder="Seleccionar especialidades" /></SelectTrigger>
                <SelectContent>
                  {professionalTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-1">Selecciona los tipos de profesionales donde se mostrará el anuncio.</p>
            </div>
             <div>
                <Label htmlFor="current_period_end">Vencimiento</Label>
                <Input id="current_period_end" name="current_period_end" type="date" value={formData.current_period_end} onChange={handleChange} />
              </div>
          </fieldset>

          <fieldset className="grid gap-3 border p-4 rounded-lg">
            <legend className="text-sm font-medium px-1">Contenido del Anuncio</legend>
            <div>
              <Label htmlFor="content_title">Título del Anuncio</Label>
              <Input id="content_title" name="title" value={formData.content[0].title} onChange={handleContentChange} />
            </div>
            <div>
              <Label htmlFor="content_description">Descripción del Anuncio</Label>
              <Textarea id="content_description" name="description" value={formData.content[0].description} onChange={handleContentChange} />
            </div>
            <div>
              <Label htmlFor="content_media_url">URL de Imagen/Video</Label>
              <Input id="content_media_url" name="media_url" value={formData.content[0].media_url} onChange={handleContentChange} />
            </div>
            <div>
              <Label htmlFor="content_call_to_action_text">Texto del Botón (CTA)</Label>
              <Input id="content_call_to_action_text" name="call_to_action_text" value={formData.content[0].call_to_action_text} onChange={handleContentChange} />
            </div>
          </fieldset>
        </form>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
          <Button type="submit" onClick={handleSubmit}>Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SponsorFormModal;