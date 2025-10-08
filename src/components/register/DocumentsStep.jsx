import React from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const DocumentsStep = ({ formData, handleInputChange }) => {

  const handleFileUpload = () => {
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo prompt! 🚀"
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Documentos de Certificación</h2>
      
      <div className="space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Sube tus documentos de certificación
          </h3>
          <p className="text-gray-600 mb-4">
            Cédula profesional, certificaciones, diplomas (PDF, JPG, PNG - máx. 5MB cada uno)
          </p>
          <Button onClick={handleFileUpload} className="mx-auto">
            Seleccionar Archivos
          </Button>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">Documentos requeridos:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Cédula profesional</li>
            <li>• Certificación de especialidad</li>
            <li>• Membresía CMCOEM (si aplica)</li>
            <li>• Certificaciones adicionales (opcional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DocumentsStep;