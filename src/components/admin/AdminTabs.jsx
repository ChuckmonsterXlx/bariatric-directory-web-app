import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PendingApplicationsTab from '@/components/admin/PendingApplicationsTab';
import ApprovedProfessionalsTab from '@/components/admin/ApprovedProfessionalsTab';
import UsersTab from '@/components/admin/UsersTab';
import SubscriptionsTab from '@/components/admin/SubscriptionsTab';
import BlogManagementTab from '@/components/admin/blog/BlogManagementTab';
import ServicesCatalogAdmin from '@/components/admin/services/ServicesCatalogAdmin';
import AdminSponsorsPanel from '@/components/admin/sponsors/AdminSponsorsPanel';
import AdminNoticesTab from '@/components/admin/notices/AdminNoticesTab';
import ReportsTab from '@/components/admin/reports/ReportsTab';
import SettingsTab from '@/components/admin/settings/SettingsTab';
import CompaniesManagementTab from '@/components/admin/companies/CompaniesManagementTab';
import { usePermissions } from '@/hooks/usePermissions';
import { PERMISSIONS } from '@/config/permissions';
import { UserX, UserCheck, Briefcase, Star, Building, Bell, Newspaper, ListPlus, BarChart3, Settings } from 'lucide-react';

const AdminTabs = (props) => {
  const { can } = usePermissions();

  const allTabs = [
    { value: "pending", label: "Solicitudes", icon: <UserX size={16} />, permission: PERMISSIONS.MANAGE_APPLICATIONS, component: <PendingApplicationsTab professionals={props.professionals} onProfessionalsChange={props.onProfessionalsChange} /> },
    { value: "approved", label: "Profesionales", icon: <UserCheck size={16} />, permission: PERMISSIONS.MANAGE_PROFESSIONALS, component: <ApprovedProfessionalsTab professionals={props.professionals} onProfessionalsChange={props.onProfessionalsChange} /> },
    { value: "companies", label: "Empresas", icon: <Building size={16} />, permission: PERMISSIONS.MANAGE_COMPANIES, component: <CompaniesManagementTab companies={props.companies} onCompaniesChange={props.onCompaniesChange} /> },
    { value: "users", label: "Usuarios Admin", icon: <Briefcase size={16} />, permission: PERMISSIONS.MANAGE_USERS, component: <UsersTab users={props.users} onUsersChange={props.onUsersChange} /> },
    { value: "subscriptions", label: "Suscripciones", icon: <Star size={16} />, permission: PERMISSIONS.MANAGE_SUBSCRIPTIONS, component: <SubscriptionsTab subscriptions={props.subscriptions} onSubscriptionsChange={props.onSubscriptionsChange} /> },
    { value: "sponsors", label: "Sponsors", icon: <Building size={16} />, permission: PERMISSIONS.MANAGE_SPONSORS, component: <AdminSponsorsPanel sponsors={props.sponsors} onSponsorsChange={props.onSponsorsChange} /> },
    { value: "notices", label: "Avisos", icon: <Bell size={16} />, permission: PERMISSIONS.MANAGE_NOTICES, component: <AdminNoticesTab /> },
    { value: "blog", label: "Blog", icon: <Newspaper size={16} />, permission: PERMISSIONS.MANAGE_BLOG, component: <BlogManagementTab /> },
    { value: "services", label: "Catálogo Servicios", icon: <ListPlus size={16} />, permission: PERMISSIONS.MANAGE_SERVICES_CATALOG, component: <ServicesCatalogAdmin servicesCatalog={props.servicesCatalog} onServicesChange={props.onServicesChange} /> },
    { value: "reports", label: "Reportes", icon: <BarChart3 size={16} />, permission: PERMISSIONS.VIEW_REPORTS, component: <ReportsTab /> },
    { value: "settings", label: "Configuración", icon: <Settings size={16} />, permission: PERMISSIONS.MANAGE_SETTINGS, component: <SettingsTab /> },
  ];

  const availableTabs = allTabs.filter(tab => can(tab.permission));
  const defaultTab = availableTabs.length > 0 ? availableTabs[0].value : '';

  if (!availableTabs.length) {
    return <p>No tienes acceso a ninguna sección.</p>;
  }

  return (
    <Tabs defaultValue={defaultTab} className="w-full" orientation="vertical">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-2">
          <TabsList className="w-full h-auto flex-col items-stretch bg-gray-100 dark:bg-gray-800/50 p-2">
            {availableTabs.map(tab => (
              <TabsTrigger key={tab.value} value={tab.value} className="justify-start gap-3 text-base py-3 px-4 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-900 data-[state=active]:shadow-md">
                {tab.icon}
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <div className="md:col-span-10">
          {availableTabs.map(tab => (
            <TabsContent key={tab.value} value={tab.value} className="mt-0">
              {tab.component}
            </TabsContent>
          ))}
        </div>
      </div>
    </Tabs>
  );
};

export default React.memo(AdminTabs);