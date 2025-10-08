import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TestimonialForm = ({ professionalId, onSuccess }) => {
  const [formData, setFormData] = useState({
    patient_name: '',
    is_anonymous: false,
    rating: 0,
    title: '',
    testimonial_text: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      toast({ title: 'Calificación requerida', description: 'Por favor, selecciona una calificación de 1 a 5 estrellas.', variant: 'destructive' });
      return;
    }
    console.log('Submitting testimonial:', { ...formData, professional_id: professionalId });
    toast({
      title: '¡Gracias por tu testimonio!',
      description: 'Tu reseña será revisada por nuestro equipo antes de ser publicada.',
    });
    onSuccess();
  };

  return (
    <Card className="border-blue-200 bg-blue-50/30">
        <CardHeader>
            <CardTitle>Comparte tu Experiencia</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label className="font-bold text-base">Tu Calificación General *</Label>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-8 w-8 cursor-pointer transition-colors ${star <= (hoverRating || formData.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      onClick={() => setFormData({ ...formData, rating: star })}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <Label htmlFor="title">Título de tu reseña *</Label>
                <Input id="title" type="text" placeholder="Ej: ¡Excelente atención!" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required maxLength={100} />
              </div>

              <div>
                <Label htmlFor="testimonial_text">Tu experiencia *</Label>
                <Textarea id="testimonial_text" placeholder="Describe tu experiencia con el profesional, el trato, los resultados, etc." value={formData.testimonial_text} onChange={(e) => setFormData({ ...formData, testimonial_text: e.target.value })} rows={5} required maxLength={1000} />
              </div>

              <div>
                <Label htmlFor="patient_name">Tu nombre</Label>
                <Input id="patient_name" type="text" placeholder="Tu nombre (opcional si publicas anónimo)" value={formData.patient_name} onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })} disabled={formData.is_anonymous} />
                <div className="flex items-center gap-2 mt-2">
                    <Checkbox id="is_anonymous" checked={formData.is_anonymous} onCheckedChange={(checked) => setFormData({ ...formData, is_anonymous: checked, patient_name: checked ? '' : formData.patient_name })} />
                    <Label htmlFor="is_anonymous" className="cursor-pointer">Quiero publicar de forma anónima</Label>
                </div>
              </div>

              <Button type="submit" className="w-full">Enviar Testimonio</Button>
            </form>
        </CardContent>
    </Card>
  );
};

export default TestimonialForm;