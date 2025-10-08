import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ProfessionalDetailsExpanded = ({ professional }) => {
    const handleDocumentView = (docName) => {
        toast({
            title: `Visualizando documento (Simulación)`,
            description: `Abriendo el documento: ${docName}`,
        });
    };

    return (
        <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-50 px-6 pb-6 pt-4 border-t border-gray-200"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Información de Contacto</h4>
                    <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-3">
                            <Mail size={16} className="text-gray-400" />
                            <a href={`mailto:${professional.email}`} className="text-blue-600 hover:underline">{professional.email}</a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone size={16} className="text-gray-400" />
                            <span className="text-gray-700">{professional.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin size={16} className="text-gray-400" />
                            <span className="text-gray-700">{professional.city}, {professional.state}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Documentos Adjuntos</h4>
                    <div className="space-y-2">
                        {professional.documents.map((doc, index) => (
                            <div key={index} className="flex items-center justify-between bg-white p-2 rounded-md border">
                                <div className="flex items-center gap-2">
                                    <FileText size={16} className="text-blue-500" />
                                    <span className="text-sm font-medium text-gray-700">{doc}</span>
                                </div>
                                <Button size="sm" variant="ghost" onClick={() => handleDocumentView(doc)}>Ver</Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProfessionalDetailsExpanded;