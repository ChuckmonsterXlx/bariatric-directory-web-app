import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, Star, DollarSign, BarChart, PieChart, MapPin, TrendingUp, Activity } from 'lucide-react';
import DateRangeSelector from '@/components/analytics/DateRangeSelector';
import MetricCard from '@/components/analytics/MetricCard';
import RegistrationsChart from '@/components/analytics/RegistrationsChart';
import SubscriptionDistribution from '@/components/analytics/SubscriptionDistribution';
import GeographicDistribution from '@/components/analytics/GeographicDistribution';
import RevenueChart from '@/components/analytics/RevenueChart';
import RecentActivity from '@/components/analytics/RecentActivity';

const AdminAnalyticsDashboard = () => {
    const [timeRange, setTimeRange] = useState('last_30_days');

    const metrics = {
        total_professionals: 127,
        professionals_change: 5.8,
        active_professionals: 98,
        active_change: 3.2,
        premium_subscriptions: 45,
        premium_change: 12.5,
        monthly_revenue: 35890,
        revenue_change: 9.1,
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Panel de Control Analítico</h2>
                <DateRangeSelector value={timeRange} onChange={setTimeRange} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard title="Total Profesionales" value={metrics.total_professionals} change={metrics.professionals_change} icon={<Users />} />
                <MetricCard title="Profesionales Activos" value={metrics.active_professionals} change={metrics.active_change} icon={<CheckCircle />} />
                <MetricCard title="Suscripciones Premium" value={metrics.premium_subscriptions} change={metrics.premium_change} icon={<Star />} />
                <MetricCard title="Ingresos del Mes" value={`$${metrics.monthly_revenue.toLocaleString('es-MX')}`} change={metrics.revenue_change} icon={<DollarSign />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center"><BarChart className="mr-2" /> Nuevos Registros</h3>
                    <RegistrationsChart />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center"><PieChart className="mr-2" /> Distribución de Suscripciones</h3>
                    <SubscriptionDistribution />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center"><TrendingUp className="mr-2" /> Ingresos por Mes</h3>
                    <RevenueChart />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center"><Activity className="mr-2" /> Actividad Reciente</h3>
                    <RecentActivity />
                </motion.div>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center"><MapPin className="mr-2" /> Distribución Geográfica de Profesionales</h3>
                <GeographicDistribution />
            </motion.div>

        </motion.div>
    );
};

export default AdminAnalyticsDashboard;