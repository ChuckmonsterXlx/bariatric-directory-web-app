import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, DollarSign, ToggleRight, SlidersHorizontal } from 'lucide-react';
import SettingsForm from '@/components/admin/settings/SettingsForm';

const SystemSettingsPanel = () => {
    const [settings, setSettings] = useState({
        general: {
            site_name: 'Directorio CMCOEM',
            maintenance_mode: false,
            registration_enabled: true,
        },
        pricing: {
            destacado_monthly: 499,
            premium_monthly: 999,
            quarterly_discount: 10,
            yearly_discount: 20,
        },
        features: {
            max_locations_basic: 1,
            max_banners_premium: 3,
            auto_approval_enabled: false,
        }
    });
    const [activeCategory, setActiveCategory] = useState('general');

    const settingsCategories = {
        general: { name: 'General', icon: Settings, settings: [
            { key: 'site_name', label: 'Nombre del Sitio', type: 'text' },
            { key: 'maintenance_mode', label: 'Modo Mantenimiento', type: 'boolean' },
            { key: 'registration_enabled', label: 'Registro de Nuevos Profesionales', type: 'boolean' }
        ]},
        pricing: { name: 'Precios y Descuentos', icon: DollarSign, settings: [
            { key: 'destacado_monthly', label: 'Plan Destacado (Mensual)', type: 'currency' },
            { key: 'premium_monthly', label: 'Plan Premium (Mensual)', type: 'currency' },
            { key: 'quarterly_discount', label: 'Descuento Trimestral (%)', type: 'percentage' },
            { key: 'yearly_discount', label: 'Descuento Anual (%)', type: 'percentage' }
        ]},
        features: { name: 'Límites y Características', icon: ToggleRight, settings: [
            { key: 'max_locations_basic', label: 'Máx. Ubicaciones (Plan Básico)', type: 'number' },
            { key: 'max_banners_premium', label: 'Máx. Banners (Plan Premium)', type: 'number' },
            { key: 'auto_approval_enabled', label: 'Auto-aprobación de Perfiles', type: 'boolean' }
        ]}
    };

    const handleValueChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [activeCategory]: {
                ...prev[activeCategory],
                [key]: value
            }
        }));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
        >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center">
                    <SlidersHorizontal className="mr-3 h-8 w-8 text-blue-500" />
                    Configuración del Sistema
                </h2>
                <p className="mt-1 text-gray-500 dark:text-gray-400">Ajusta los parámetros globales de la plataforma.</p>
            </div>
            <div className="flex flex-col md:flex-row">
                <aside className="w-full md:w-1/4 p-6 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700">
                    <nav className="space-y-2">
                        {Object.entries(settingsCategories).map(([key, category]) => (
                            <button
                                key={key}
                                onClick={() => setActiveCategory(key)}
                                className={`w-full flex items-center text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
                                    activeCategory === key
                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                            >
                                <category.icon className="mr-3 h-5 w-5" />
                                <span className="font-medium">{category.name}</span>
                            </button>
                        ))}
                    </nav>
                </aside>
                <main className="w-full md:w-3/4 p-8">
                    <SettingsForm
                        category={settingsCategories[activeCategory]}
                        values={settings[activeCategory]}
                        onValueChange={handleValueChange}
                    />
                </main>
            </div>
        </motion.div>
    );
};

export default SystemSettingsPanel;