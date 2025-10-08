export const NOTICE_TYPES = {
  info: { label: 'Información', icon: 'ℹ️', color: 'blue', bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-700' },
  warning: { label: 'Advertencia', icon: '⚠️', color: 'yellow', bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-700' },
  urgent: { label: 'Urgente', icon: '🚨', color: 'red', bg: 'bg-red-50', border: 'border-red-500', text: 'text-red-700' }
};

export const adminNotices = [
  {
    id: "notice_1",
    professional_id: 1,
    admin_user_id: 101,
    notice_type: 'info',
    title: "Actualización de Políticas de Publicidad",
    message: "Te informamos que hemos actualizado nuestras políticas de publicidad para banners. Por favor, revísalas en la sección de configuración para asegurar que tus campañas cumplan con las nuevas directrices. Los cambios entrarán en vigor el próximo mes.",
    start_date: "2025-09-20T10:00:00Z",
    end_date: "2025-10-20T23:59:59Z",
    is_active: true,
    is_read: false,
    allow_response: false,
  },
  {
    id: "notice_2",
    professional_id: 1,
    admin_user_id: 102,
    notice_type: 'warning',
    title: "Documento de Certificación Próximo a Vencer",
    message: "Hemos detectado que tu certificación del 'Consejo Mexicano de Cirugía General' está próxima a vencer. Por favor, sube una versión actualizada antes de la fecha de expiración para evitar la suspensión temporal de tu perfil.",
    start_date: "2025-10-01T09:00:00Z",
    end_date: null,
    is_active: true,
    is_read: true,
    read_at: "2025-10-02T11:00:00Z",
    allow_response: true,
  },
  {
    id: "notice_3",
    professional_id: 2, // For another professional
    admin_user_id: 101,
    notice_type: 'urgent',
    title: "Acción Requerida: Verificación de Cuenta",
    message: "Se ha detectado actividad inusual en tu cuenta. Por tu seguridad, hemos limitado temporalmente el acceso a ciertas funciones. Por favor, contacta a soporte de inmediato para verificar tu identidad y restaurar el acceso completo.",
    start_date: "2025-10-03T08:00:00Z",
    end_date: "2025-10-06T08:00:00Z",
    is_active: true,
    is_read: false,
    allow_response: false,
  },
];