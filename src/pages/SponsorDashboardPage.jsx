import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Eye, MousePointerClick, TrendingUp, UserCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import DateRangeSelector from '@/components/analytics/DateRangeSelector';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const MOCK_ANALYTICS = {
  last_30_days: {
    total_impressions: 152345,
    impressions_change: 12.5,
    total_clicks: 890,
    clicks_change: 8.2,
    ctr: 0.58,
    ctr_change: -4.1,
    active_placements: 231,
    top_professionals: [
      { id: 1, name: 'Dr. Carlos Mendoza', impressions: 12500, clicks: 98 },
      { id: 2, name: 'Dra. Ana Torres', impressions: 11200, clicks: 85 },
      { id: 3, name: 'Dr. Luis Navarro', impressions: 9800, clicks: 70 },
    ]
  },
  last_7_days: {
    total_impressions: 45210,
    impressions_change: 5.1,
    total_clicks: 250,
    clicks_change: -2.3,
    ctr: 0.55,
    ctr_change: -7.2,
    active_placements: 231,
    top_professionals: [
      { id: 1, name: 'Dr. Carlos Mendoza', impressions: 3500, clicks: 25 },
      { id: 2, name: 'Dra. Ana Torres', impressions: 3100, clicks: 20 },
      { id: 3, name: 'Dr. Luis Navarro', impressions: 2800, clicks: 18 },
    ]
  }
};

const MetricCard = ({ title, value, change, icon }) => {
  const isPositive = change >= 0;
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          <span className={isPositive ? "text-green-500" : "text-red-500"}>
            {isPositive ? '+' : ''}{change}%
          </span>
          {' '} vs período anterior
        </p>
      </CardContent>
    </Card>
  );
};


const SponsorDashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [dateRange, setDateRange] = useState('last_30_days');

  useEffect(() => {
    setAnalytics(MOCK_ANALYTICS[dateRange] || MOCK_ANALYTICS.last_30_days);
  }, [dateRange]);

  if (!analytics) return <div>Cargando...</div>;
  
  const handleUnimplemented = () => {
      toast({title: "🚧 Funcionalidad no implementada", description: "¡Pero no te preocupes! Puedes solicitarlo en tu próximo prompt! 🚀"});
  };

  return (
    <>
      <Helmet>
        <title>Panel de Sponsor - CMCOEM</title>
        <meta name="description" content="Analíticas y gestión de campañas para sponsors." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Panel de Sponsor
            </h1>
            <DateRangeSelector value={dateRange} onChange={setDateRange} />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Impresiones" value={analytics.total_impressions.toLocaleString()} change={analytics.impressions_change} icon={<Eye className="h-4 w-4 text-muted-foreground" />} />
            <MetricCard title="Clicks" value={analytics.total_clicks.toLocaleString()} change={analytics.clicks_change} icon={<MousePointerClick className="h-4 w-4 text-muted-foreground" />} />
            <MetricCard title="CTR" value={`${analytics.ctr.toFixed(2)}%`} change={analytics.ctr_change} icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />} />
            <MetricCard title="Perfiles Activos" value={analytics.active_placements} change={0} icon={<UserCheck className="h-4 w-4 text-muted-foreground" />} />
          </div>

          <div className="grid grid-cols-1 gap-8 mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Top Profesionales por Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Profesional</TableHead>
                      <TableHead className="text-right">Impresiones</TableHead>
                      <TableHead className="text-right">Clicks</TableHead>
                      <TableHead className="text-right">CTR</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analytics.top_professionals.map(prof => (
                      <TableRow key={prof.id}>
                        <TableCell className="font-medium">{prof.name}</TableCell>
                        <TableCell className="text-right">{prof.impressions.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{prof.clicks.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{((prof.clicks / prof.impressions) * 100).toFixed(2)}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gestión de Contenido</CardTitle>
                <Button onClick={handleUnimplemented}>+ Agregar Contenido</Button>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Aquí podrás administrar tus banners y tarjetas de contenido.</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SponsorDashboardPage;