import React from 'react';
import { Helmet } from 'react-helmet';
import ServicesCatalogAdmin from '@/components/admin/services/ServicesCatalogAdmin';

const AdminServicesCatalogPage = () => {
  return (
    <>
      <Helmet>
        <title>Catálogo de Servicios - Admin CMCOEM</title>
        <meta name="description" content="Gestiona el catálogo de servicios ofrecidos por los profesionales en el directorio." />
      </Helmet>
      <div className="p-4 sm:p-6 lg:p-8">
        <ServicesCatalogAdmin />
      </div>
    </>
  );
};

export default AdminServicesCatalogPage;