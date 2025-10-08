import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/SocialIcons';
import { toast } from '@/components/ui/use-toast';

const WhatsAppButton = ({ professional, customMessage, fullWidth = false }) => {
  const handleClick = () => {
    if (!professional.whatsapp) {
      toast({
        title: "WhatsApp no disponible",
        description: "Este profesional no ha proporcionado un número de WhatsApp.",
        variant: "destructive"
      });
      return;
    }

    const phone = professional.whatsapp.replace(/[^\d]/g, '');
    const defaultMessage = `Hola Dr./Dra. ${professional.name.split(' ').slice(1).join(' ')}, encontré su perfil en el directorio CMCOEM y me gustaría hacer una consulta.`;
    const finalMessage = customMessage || defaultMessage;
    const encodedMessage = encodeURIComponent(finalMessage);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;

    toast({
      title: "Abriendo WhatsApp...",
      description: "Serás redirigido para contactar al profesional."
    });

    window.open(url, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      className={`bg-green-500 hover:bg-green-600 text-white ${fullWidth ? 'w-full' : ''}`}
    >
      <WhatsAppIcon className="mr-2 h-5 w-5" />
      Contactar por WhatsApp
    </Button>
  );
};

export default WhatsAppButton;