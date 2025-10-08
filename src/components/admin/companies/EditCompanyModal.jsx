import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import CreateCompanyWizard from '@/components/company/CreateCompanyWizard';

const EditCompanyModal = ({ company, isOpen, onClose, onSave }) => {
  const isEditing = !!company;
  const title = isEditing ? 'Editar Empresa' : 'Crear Nueva Empresa';
  const description = isEditing 
    ? `Modifica los detalles del perfil de ${company.company_name}.`
    : 'Completa los siguientes pasos para registrar una nueva empresa.';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto flex-grow pr-6 -mr-6">
          <CreateCompanyWizard
            initialData={company}
            onSave={onSave}
            onCancel={onClose}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditCompanyModal;