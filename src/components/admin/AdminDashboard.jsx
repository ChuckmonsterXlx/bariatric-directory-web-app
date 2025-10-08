import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX, Settings, Shield, Megaphone, Star, Briefcase, BarChart3, FileText, Image, Newspaper, ListPlus } from 'lucide-react';
import AdminStats from '@/components/admin/AdminStats';
import AdminTabs from '@/components/admin/AdminTabs';
import PendingApplicationsTab from '@/components/admin/PendingApplicationsTab';
import ApprovedProfessionalsTab from '@/components/admin/ApprovedProfessionalsTab';
import PromotionsTab from '@/components/admin/PromotionsTab';
import SubscriptionsTab from '@/components/admin/SubscriptionsTab';
import UsersTab from '@/components/admin/UsersTab';
import SettingsTab from '@/components/admin/SettingsTab';
import AnalyticsTab from '@/components/admin/AnalyticsTab';
import ReportsTab from '@/components/admin/reports/ReportsTab';
import BannerManagementTab from '@/components/admin/BannerManagementTab';
import BlogManagementTab from '@/components/admin/blog/BlogManagementTab';
import ServicesCatalogAdmin from '@/components/admin/services/ServicesCatalogAdmin';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const allApplications = [
    { id: 1, name: "Dr. Ana Martínez", specialty: "Nutrióloga Bariátrica", state: "Jalisco", city: "Guadalajara", submittedDate: "2025-08-25", documents: ["cedula.pdf", "certificacion.pdf"], email: "ana.martinez@email.com", phone: "+52 33 1234 5678", status: 'pending' },
    { id: 2, name: "Dr. Roberto Silva", specialty: "Psicólogo de la Obesidad", state: "Nuevo León", city: "Monterrey", submittedDate: "2025-08-24", documents: ["cedula.pdf", "especialidad.pdf", "cmcoem.pdf"], email: "roberto.silva@email.com", phone: "+52 81 9876 5432", status: 'under_review' }
  ];

  const approvedProfessionals = [
    { id: 3, name: "Dr. Carlos Mendoza", specialty: "Cirujano Bariátrico", state: "Ciudad de México", city: "Polanco", approvedDate: "2025-08-20", isPremium: true, status: 'approved' },
    { id: 4, name: "Dra. María López", specialty: "Cirujana Bariátrica", state: "Baja California", city: "Tijuana", approvedDate: "2025-08-18", isPremium: true, status: 'approved' }
  ];

  const stats = [
    { icon: Users, label: "Total Profesionales", value: "127", color: "blue" },
    { icon: UserCheck, label: "Aprobados", value: "98", color: "green" },
    { icon: UserX, label: "Pendientes", value: "29", color: "yellow" },
    { icon: Shield, label: "Verificación Hoy", value: "5", color: "purple" }
  ];

  const tabsConfig = [
    { id: 'pending', label: 'Solicitudes', icon: UserX, content: <PendingApplicationsTab applications={allApplications} /> },
    { id: 'approved', label: 'Profesionales', icon: UserCheck, content: <ApprovedProfessionalsTab professionals={approvedProfessionals} /> },
    { id: 'subscriptions', label: 'Suscripciones', icon: Star, content: <SubscriptionsTab /> },
    { id: 'promotions', label: 'Promociones', icon: Megaphone, content: <PromotionsTab /> },
    { id: 'banners', label: 'Banners Pub.', icon: Image, content: <BannerManagementTab /> },
    { id: 'blog', label: 'Blog', icon: Newspaper, content: <BlogManagementTab /> },
    { id: 'services', label: 'Catálogo Servicios', icon: ListPlus, content: <ServicesCatalogAdmin /> },
    { id: 'analytics', label: 'Analíticas', icon: BarChart3, content: <AnalyticsTab /> },
    { id: 'reports', label: 'Reportes', icon: FileText, content: <ReportsTab /> },
    { id: 'users', label: 'Usuarios Admin', icon: Briefcase, content: <UsersTab /> },
    { id: 'settings', label: 'Configuración', icon: Settings, content: <SettingsTab /> }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 dark:bg-gray-900"
    >
      <header className="bg-gradient-to-r from-blue-700 to-purple-800 shadow-lg">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            Panel de Administración
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-xl text-blue-100"
          >
            Gestión integral del directorio de profesionales CMCOEM.
          </motion.p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 w-full">
        <AdminStats stats={stats} />
        <div className="mt-8">
          <AdminTabs tabs={tabsConfig} activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </main>
    </motion.div>
  );
};

export default AdminDashboard;