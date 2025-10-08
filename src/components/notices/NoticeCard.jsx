import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NOTICE_TYPES } from '@/config/adminNotices';
import { Button } from '@/components/ui/button';
import { Check, MessageSquare, CornerDownRight } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';

const NoticeCard = ({ notice, onMarkRead }) => {
  const [showResponse, setShowResponse] = useState(false);
  const [response, setResponse] = useState('');
  
  const config = NOTICE_TYPES[notice.notice_type];

  const handleSendResponse = () => {
    if (response.trim() === '') {
        toast({ title: "Error", description: "La respuesta no puede estar vacía.", variant: "destructive"});
        return;
    }
    toast({ title: "Respuesta enviada", description: "Tu respuesta ha sido enviada al administrador."});
    console.log("Response sent:", response);
    setShowResponse(false);
    setResponse('');
    // Here you would make an API call to send the response.
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={`p-4 rounded-lg border-l-4 ${config.bg} ${config.border}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className={`text-lg font-bold ${config.text} flex items-center`}>
            <span className="text-2xl mr-2">{config.icon}</span>
            {notice.title}
          </h3>
          <p className="text-sm text-gray-700 mt-2">{notice.message}</p>
        </div>
        {!notice.is_read && (
          <Button variant="ghost" size="sm" onClick={onMarkRead} className="flex-shrink-0 ml-4">
            <Check className="h-4 w-4 mr-1" />
            Marcar como leído
          </Button>
        )}
      </div>
      
      {(notice.allow_response || showResponse) && (
        <div className="mt-4 pt-4 border-t border-gray-300/50">
            {!showResponse && notice.allow_response && (
                <Button variant="outline" size="sm" onClick={() => setShowResponse(true)}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Responder al administrador
                </Button>
            )}
            {showResponse && (
                <div>
                    <h4 className="text-sm font-semibold mb-2 text-gray-800">Tu respuesta:</h4>
                    <Textarea 
                        value={response}
                        onChange={(e) => setResponse(e.target.value)}
                        placeholder="Escribe tu respuesta aquí..."
                        className="bg-white"
                    />
                    <div className="flex gap-2 mt-2 justify-end">
                        <Button variant="ghost" size="sm" onClick={() => setShowResponse(false)}>Cancelar</Button>
                        <Button size="sm" onClick={handleSendResponse}>
                           <CornerDownRight className="h-4 w-4 mr-2" /> Enviar Respuesta
                        </Button>
                    </div>
                </div>
            )}
        </div>
      )}
    </motion.div>
  );
};

export default NoticeCard;