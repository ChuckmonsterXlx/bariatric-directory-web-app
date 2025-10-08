import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NoticeCard from '@/components/notices/NoticeCard';
import { adminNotices as allNotices } from '@/config/adminNotices';
import { toast } from '@/components/ui/use-toast';
import { Bell, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NoticesDashboard = ({ professionalId }) => {
  const [notices, setNotices] = useState([]);
  const [filter, setFilter] = useState('active'); // 'active' or 'all'

  useEffect(() => {
    // Simulate fetching notices for the specific professional
    const professionalNotices = allNotices.filter(n => n.professional_id === professionalId);
    if (filter === 'active') {
      setNotices(professionalNotices.filter(n => !n.is_read && n.is_active));
    } else {
      setNotices(professionalNotices);
    }
  }, [professionalId, filter]);
  
  const handleMarkAsRead = (noticeId) => {
    setNotices(prevNotices => prevNotices.filter(n => n.id !== noticeId));
    toast({ title: "Aviso marcado como leído." });
    // In a real app, you would also make an API call here.
  };

  const unreadCount = notices.filter(n => !n.is_read && n.is_active).length;

  if (unreadCount === 0 && filter === 'active') {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-center text-center">
        <div className="flex flex-col items-center">
          <Check className="h-12 w-12 text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900">¡Todo en orden!</h3>
          <p className="text-gray-600 mt-1">No tienes avisos nuevos de CMCOEM.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <Bell className="h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Avisos de CMCOEM</h2>
        </div>
        {unreadCount > 0 && (
          <div className="bg-red-500 text-white rounded-full h-7 w-7 flex items-center justify-center text-sm font-bold">
            {unreadCount}
          </div>
        )}
      </div>
      <div className="space-y-4">
        <AnimatePresence>
          {notices.map(notice => (
            <NoticeCard 
              key={notice.id} 
              notice={notice} 
              onMarkRead={() => handleMarkAsRead(notice.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NoticesDashboard;