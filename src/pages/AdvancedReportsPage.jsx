import React from 'react';
import { Helmet } from 'react-helmet';
import ReportGenerator from '@/components/admin/reports/ReportGenerator';

const AdvancedReportsPage = () => {
  return (
    <>
      <Helmet>
        <title>Reportes Avanzados - CMCOEM</title>
        <meta name="description" content="Genera reportes detallados sobre profesionales, ingresos y uso de la plataforma." />
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <ReportGenerator />
      </div>
    </>
  );
};

export default AdvancedReportsPage;