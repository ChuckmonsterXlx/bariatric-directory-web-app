import React from 'react';
import { Helmet } from 'react-helmet';
import SystemSettingsPanel from '@/components/admin/settings/SystemSettingsPanel';

const SystemSettingsPage = () => {
  return (
    <>
      <Helmet>
        <title>Configuración del Sistema - CMCOEM</title>
        <meta name="description" content="Gestiona la configuración global del directorio CMCOEM." />
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <SystemSettingsPanel />
      </div>
    </>
  );
};

export default SystemSettingsPage;