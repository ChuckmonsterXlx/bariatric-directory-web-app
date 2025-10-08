import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX, Shield } from 'lucide-react';

const AdminStats = () => {
  const stats = [
    { icon: Users, label: "Total Profesionales", value: "127", color: "blue" },
    { icon: UserCheck, label: "Aprobados", value: "98", color: "green" },
    { icon: UserX, label: "Pendientes", value: "29", color: "yellow" },
    { icon: Shield, label: "Verificación Hoy", value: "5", color: "purple" }
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 text-white',
    green: 'from-green-500 to-green-600 text-white',
    yellow: 'from-yellow-400 to-yellow-500 text-yellow-900',
    purple: 'from-purple-500 to-purple-600 text-white',
  };

  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
            className={`bg-gradient-to-br ${colorClasses[stat.color]} rounded-2xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300`}
          >
            <div className="flex items-center justify-between">
              <div className={`bg-white/20 p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm font-medium opacity-90">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AdminStats;