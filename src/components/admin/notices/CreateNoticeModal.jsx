import React, { useState } from 'react';
import { NOTICE_TYPES } from '@/config/adminNotices';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { X } from 'lucide-react';

const CreateNoticeModal = ({ professional, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    notice_type: 'info',
    title: '',
    message: '',
    end_date: '',
    send_email: true,
    allow_response: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Creating notice for:", professional.id, formData);
    onSave();
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Crear Aviso para {professional.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notice_type" className="text-right">Tipo</Label>
              <Select onValueChange={(value) => setFormData(prev => ({...prev, notice_type: value}))} defaultValue={formData.notice_type}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Selecciona un tipo" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(NOTICE_TYPES).map(([key, { label, icon }]) => (
                    <SelectItem key={key} value={key}>{icon} {label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">Título</Label>
              <Input id="title" value={formData.title} onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))} className="col-span-3" required/>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="message" className="text-right">Mensaje</Label>
              <Textarea id="message" value={formData.message} onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="end_date" className="text-right">Fecha de Fin (Opcional)</Label>
              <Input id="end_date" type="date" value={formData.end_date} onChange={(e) => setFormData(prev => ({...prev, end_date: e.target.value}))} className="col-span-3" />
            </div>
            <div className="col-span-4 flex items-center justify-end space-x-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="allow_response" checked={formData.allow_response} onCheckedChange={(checked) => setFormData(prev => ({...prev, allow_response: checked}))} />
                    <Label htmlFor="allow_response">Permitir respuesta</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="send_email" checked={formData.send_email} onCheckedChange={(checked) => setFormData(prev => ({...prev, send_email: checked}))} />
                    <Label htmlFor="send_email">Enviar por email</Label>
                </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Crear Aviso</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateNoticeModal;