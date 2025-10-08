import React from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

const REJECTION_REASONS = [
    { id: 'incomplete_documents', label: 'Documentación incompleta o inválida.' },
    { id: 'unverified_certification', label: 'Certificación no pudo ser verificada.' },
    { id: 'inconsistent_information', label: 'Información inconsistente o contradictoria.' },
    { id: 'does_not_meet_criteria', label: 'No cumple con los criterios de membresía.' },
];

const RejectionReasonForm = ({ reason, setReason, customReason, setCustomReason }) => {
    return (
        <div className="space-y-4 py-4">
            <RadioGroup value={reason} onValueChange={setReason}>
                {REJECTION_REASONS.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={item.id} id={item.id} />
                        <Label htmlFor={item.id}>{item.label}</Label>
                    </div>
                ))}
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Otro motivo (especificar)</Label>
                </div>
            </RadioGroup>
            {reason === 'other' && (
                <Textarea
                    placeholder="Describe el motivo del rechazo..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    className="mt-2"
                />
            )}
        </div>
    );
};

export default RejectionReasonForm;