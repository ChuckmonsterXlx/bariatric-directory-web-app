import React from 'react';
import { UserCheck, UserX, Star, Megaphone } from 'lucide-react';
import { motion } from 'framer-motion';

const activities = [
  { icon: UserCheck, text: 'Dr. Ana Martínez fue aprobada por Admin.', time: 'Hace 5 min' },
  { icon: Star, text: 'Dra. Laura G. actualizó a plan Premium.', time: 'Hace 25 min' },
  { icon: Megaphone, text: 'Nuevo banner pendiente de moderación.', time: 'Hace 1 hora' },
  { icon: UserX, text: 'Solicitud de "Médico Anónimo" fue rechazada.', time: 'Hace 3 horas' },
  { icon: UserCheck, text: 'Dr. Roberto Silva fue aprobado por Admin.', time: 'Hace 5 horas' },
];

const IconWrapper = ({ icon: Icon, color }) => (
    <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${color}`}>
        <Icon className="h-4 w-4 text-white" />
    </div>
);

const iconConfig = {
    UserCheck: { component: UserCheck, color: "bg-green-500" },
    UserX: { component: UserX, color: "bg-red-500" },
    Star: { component: Star, color: "bg-yellow-500" },
    Megaphone: { component: Megaphone, color: "bg-blue-500" },
};

const RecentActivity = () => {
  return (
    <ul className="space-y-4">
      {activities.map((activity, index) => {
        const IconData = iconConfig[activity.icon.name] || iconConfig.UserCheck;
        return (
            <motion.li 
                key={index} 
                className="flex items-start space-x-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
            >
                <IconWrapper icon={IconData.component} color={IconData.color} />
                <div className="flex-1">
                    <p className="text-sm text-gray-800 dark:text-gray-200">{activity.text}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
            </motion.li>
        );
      })}
    </ul>
  );
};

export default RecentActivity;