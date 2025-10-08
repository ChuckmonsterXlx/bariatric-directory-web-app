import React, { useState } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import RejectionReasonForm from '@/components/admin/RejectionReasonForm';

const RejectDialog = ({ open, onOpenChange, onConfirm, professionalName }) => {
    const [reason, setReason] = useState('');
    const [customReason, setCustomReason] = useState('');

    const handleConfirm = () => {
        const finalReason = reason === 'other' ? customReason : reason;
        if (!finalReason) {
            // Simple validation feedback
            alert('Por favor, selecciona o escribe un motivo de rechazo.');
            return;
        }
        onConfirm(finalReason);
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro de que quieres rechazar a {professionalName}?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. El profesional será notificado sobre el rechazo. Por favor, proporciona un motivo.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <RejectionReasonForm
                    reason={reason}
                    setReason={setReason}
                    customReason={customReason}
                    setCustomReason={setCustomReason}
                />
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirm} className="bg-red-600 hover:bg-red-700">
                        Confirmar Rechazo
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default RejectDialog;