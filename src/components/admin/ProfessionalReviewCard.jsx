import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Check, X, Clock, FileText, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfessionalDetailsExpanded from '@/components/admin/ProfessionalDetailsExpanded';
import RejectDialog from '@/components/admin/RejectDialog';
import { Badge } from '@/components/ui/badge';

const getStatusBadge = (status) => {
    switch (status) {
        case 'pending':
            return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"><Clock size={14} className="mr-1.5"/>Pendiente</Badge>;
        case 'under_review':
            return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"><Eye size={14} className="mr-1.5"/>En Revisión</Badge>;
        default:
            return <Badge>{status}</Badge>;
    }
};

const ProfessionalReviewCard = ({ professional, onApprove, onReject, index }) => {
    const [showDetails, setShowDetails] = useState(false);
    const [isRejecting, setIsRejecting] = useState(false);

    const handleRejectConfirm = (reason) => {
        onReject(professional.id, reason);
        setIsRejecting(false);
    };

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
                <div className="p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start">
                        <div className="flex items-start gap-4">
                            <div className="relative">
                                <img className="h-20 w-20 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-sm" alt={`Foto de perfil de ${professional.name}`} src="https://images.unsplash.com/photo-1588966915713-6d43603478e5" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{professional.name}</h3>
                                <p className="text-blue-600 dark:text-blue-400 font-semibold">{professional.specialty}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{professional.city}, {professional.state}</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Solicitó el {professional.submittedDate}</p>
                            </div>
                        </div>
                        <div className="mt-4 sm:mt-0">
                            {getStatusBadge(professional.status)}
                        </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <FileText size={16} />
                            <span>{professional.documents.length} documentos para revisar</span>
                        </div>
                        <div className="flex gap-2">
                             <Button variant="outline" size="sm" onClick={() => setShowDetails(!showDetails)}>
                                <Eye className="mr-2 h-4 w-4" />
                                {showDetails ? 'Ocultar' : 'Ver'} Detalles
                                <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => onApprove(professional.id)}>
                                <Check className="mr-2 h-4 w-4" />
                                Aprobar
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => setIsRejecting(true)}>
                                <X className="mr-2 h-4 w-4" />
                                Rechazar
                            </Button>
                        </div>
                    </div>
                </div>

                {showDetails && <ProfessionalDetailsExpanded professional={professional} />}
            </motion.div>
            <RejectDialog
                open={isRejecting}
                onOpenChange={setIsRejecting}
                onConfirm={handleRejectConfirm}
                professionalName={professional.name}
            />
        </>
    );
};

export default React.memo(ProfessionalReviewCard);