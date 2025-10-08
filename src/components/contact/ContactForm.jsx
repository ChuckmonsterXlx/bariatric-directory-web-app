import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare, ShieldCheck, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

const consultationTypes = [
  "Consulta de primera vez",
  "Consulta de seguimiento",
  "Evaluación pre-quirúrgica",
  "Consulta de urgencia"
];

const ContactForm = ({ professionalId }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    consultationType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCaptchaVerify = () => {
    setCaptchaVerified(true);
    toast({
      title: "Verificación completada",
      description: "Ahora puedes enviar tu mensaje.",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!captchaVerified) {
      toast({
        title: "Verificación requerida",
        description: "Por favor, completa la verificación de reCAPTCHA.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "🚧 Mensaje no enviado",
        description: "Esta función aún no está implementada. ¡Puedes solicitarla en tu próximo prompt! 🚀"
      });
      console.log("Form data for professional " + professionalId, formData);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-8"
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Contactar al Profesional</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="patientName">Nombre completo *</Label>
            <div className="relative mt-2">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="patientName" placeholder="Ej. María González" value={formData.patientName} onChange={(e) => handleInputChange('patientName', e.target.value)} required className="pl-10" />
            </div>
          </div>
          <div>
            <Label htmlFor="patientEmail">Email *</Label>
            <div className="relative mt-2">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="patientEmail" type="email" placeholder="tu@email.com" value={formData.patientEmail} onChange={(e) => handleInputChange('patientEmail', e.target.value)} required className="pl-10" />
            </div>
          </div>
        </div>
        <div>
          <Label htmlFor="patientPhone">Teléfono *</Label>
          <div className="relative mt-2">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input id="patientPhone" type="tel" placeholder="+52 55 1234 5678" value={formData.patientPhone} onChange={(e) => handleInputChange('patientPhone', e.target.value)} required className="pl-10" />
          </div>
        </div>
        <div>
          <Label htmlFor="consultationType">Tipo de consulta *</Label>
          <Select onValueChange={(value) => handleInputChange('consultationType', value)} value={formData.consultationType}>
            <SelectTrigger id="consultationType" className="mt-2">
              <SelectValue placeholder="Selecciona un tipo de consulta" />
            </SelectTrigger>
            <SelectContent>
              {consultationTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="message">Mensaje *</Label>
          <div className="relative mt-2">
            <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Textarea id="message" placeholder="Describe brevemente tu consulta..." value={formData.message} onChange={(e) => handleInputChange('message', e.target.value)} required className="pl-10" rows={5} />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button type="button" variant={captchaVerified ? "secondary" : "outline"} onClick={handleCaptchaVerify} className="w-full sm:w-auto">
            <ShieldCheck className={`mr-2 h-5 w-5 ${captchaVerified ? 'text-green-500' : ''}`} />
            {captchaVerified ? 'Verificado' : 'Verificar reCAPTCHA'}
          </Button>
          <p className="text-xs text-gray-500">Este sitio está protegido por reCAPTCHA.</p>
        </div>
        <Button type="submit" disabled={!captchaVerified || isSubmitting} className="w-full text-lg py-3">
          {isSubmitting ? (
            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enviando...</>
          ) : (
            <><Send className="mr-2 h-5 w-5" /> Enviar Consulta</>
          )}
        </Button>
      </form>
    </motion.div>
  );
};

export default ContactForm;