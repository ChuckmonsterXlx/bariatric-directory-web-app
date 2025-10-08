import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Textarea } from '@/components/ui/textarea'; // This line was added

const AppointmentBooking = ({ professionalId }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({ patient_name: '', patient_email: '', patient_phone: '', notes: '' });
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (selectedDate) {
      setIsLoadingSlots(true);
      setAvailableSlots([]);
      setSelectedSlot(null);
      // Simulate API call to fetch available slots
      setTimeout(() => {
        const slots = ['09:00', '09:30', '11:00', '12:30', '14:00', '15:30', '16:00'];
        setAvailableSlots(slots);
        setIsLoadingSlots(false);
      }, 1000);
    }
  }, [selectedDate, professionalId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking appointment:', {
      ...formData,
      professional_id: professionalId,
      appointment_date: selectedDate,
      appointment_time: selectedSlot
    });
    toast({
      title: '¡Cita Agendada!',
      description: `Recibirás una confirmación por email para tu cita el ${selectedDate} a las ${selectedSlot}.`,
    });
    setSelectedSlot(null);
    setFormData({ patient_name: '', patient_email: '', patient_phone: '', notes: '' });
  };

  return (
    <div className="p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Agendar Cita de Valoración</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Label htmlFor="appointment_date" className="font-semibold text-lg mb-3 flex items-center gap-2"><Calendar /> Selecciona una Fecha</Label>
          <Input id="appointment_date" type="date" min={new Date().toISOString().split('T')[0]} onChange={(e) => setSelectedDate(e.target.value)} />
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><Clock /> Horarios Disponibles</h3>
          <AnimatePresence>
            {!selectedDate ? (
              <p className="text-gray-500 pt-2">Selecciona una fecha para ver los horarios.</p>
            ) : isLoadingSlots ? (
              <div className="flex justify-center items-center h-24">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : availableSlots.length === 0 ? (
              <p className="text-red-500 pt-2">No hay horarios disponibles para esta fecha.</p>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-3 gap-2">
                {availableSlots.map(slot => (
                  <Button key={slot} onClick={() => setSelectedSlot(slot)} variant={selectedSlot === slot ? 'default' : 'outline'}>
                    {slot}
                  </Button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <AnimatePresence>
      {selectedSlot && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
          <form onSubmit={handleSubmit} className="p-6 bg-blue-50 rounded-lg border border-blue-200 space-y-4">
            <h3 className="font-bold text-lg mb-4 text-blue-900">Confirma los detalles de tu cita para el {selectedDate} a las {selectedSlot}</h3>
            <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" /><Input type="text" placeholder="Nombre completo *" value={formData.patient_name} onChange={(e) => setFormData({...formData, patient_name: e.target.value})} className="pl-10" required /></div>
            <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" /><Input type="email" placeholder="Correo electrónico *" value={formData.patient_email} onChange={(e) => setFormData({...formData, patient_email: e.target.value})} className="pl-10" required /></div>
            <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" /><Input type="tel" placeholder="Teléfono de contacto *" value={formData.patient_phone} onChange={(e) => setFormData({...formData, patient_phone: e.target.value})} className="pl-10" required /></div>
            <div className="relative"><MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-400" /><Textarea placeholder="Notas adicionales (opcional)" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="pl-10" rows={2} /></div>
            <Button type="submit" className="w-full">Confirmar Cita</Button>
          </form>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default AppointmentBooking;