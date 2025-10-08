import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { PlusCircle, Trash2, Upload, File } from 'lucide-react';

const CertificationsEditor = ({ professional, onSave }) => {
  const [certifications, setCertifications] = useState(professional.certifications || []);
  const [editing, setEditing] = useState(false);
  const [newCert, setNewCert] = useState({ name: '', file: null, fileName: '' });
  const { toast } = useToast();

  const addCertification = () => {
    if (!newCert.name || !newCert.file) {
        toast({ title: "Campos requeridos", description: "Nombre y archivo son obligatorios.", variant: "destructive" });
        return;
    }
    setCertifications([...certifications, { ...newCert, id: Date.now() }]);
    setNewCert({ name: '', file: null, fileName: '' });
  };

  const removeCertification = (id) => {
    setCertifications(certifications.filter(cert => cert.id !== id));
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewCert({...newCert, file: file, fileName: file.name });
    }
  }

  const handleSave = () => {
    onSave({ certifications: certifications });
    setEditing(false);
    toast({ title: "Certificaciones guardadas", description: "Tus certificaciones han sido actualizadas." });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-xl">Certificaciones y Documentos</h3>
        <Button variant="outline" onClick={() => setEditing(!editing)}>
          {editing ? 'Cancelar' : 'Editar'}
        </Button>
      </div>
      
      {editing ? (
        <div>
          <div className="border-2 border-dashed rounded-lg p-4 mb-4 space-y-3">
            <h4 className="font-medium">Agregar Certificación</h4>
            <Input type="text" placeholder="Nombre de la certificación *" value={newCert.name} onChange={(e) => setNewCert({...newCert, name: e.target.value})} />
            <Label htmlFor="cert-file" className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <Upload className="h-5 w-5" />
                <span>{newCert.fileName || 'Subir archivo PDF *'}</span>
            </Label>
            <Input id="cert-file" type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
            <Button onClick={addCertification} size="sm"><PlusCircle className="mr-2 h-4 w-4" />Agregar</Button>
          </div>
          
          {certifications.map(cert => (
            <div key={cert.id} className="p-3 border rounded mb-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <File className="h-5 w-5 text-blue-500" />
                <span className="font-medium">{cert.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeCertification(cert.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
            </div>
          ))}
          
          <Button onClick={handleSave} className="mt-4">Guardar Certificaciones</Button>
        </div>
      ) : (
        <div className="space-y-3">
          {certifications.length === 0 ? (
            <p className="text-gray-500">Agrega tus certificaciones para aumentar la confianza.</p>
          ) : (
            certifications.map(cert => (
              <div key={cert.id} className="flex items-center gap-3">
                <File className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-800">{cert.name}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default CertificationsEditor;