import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/use-toast';
import DateRangeSelector from '@/components/analytics/DateRangeSelector';

const ReportGenerator = () => {
    const [reportType, setReportType] = useState('professionals');
    const [dateRange, setDateRange] = useState('last_30_days');
    const [format, setFormat] = useState('pdf');

    const handleGenerateReport = () => {
        toast({
            title: "Generando Reporte (Simulación)",
            description: `Se está generando tu reporte de "${reportType}" en formato ${format.toUpperCase()}.`,
            className: 'bg-blue-100 text-blue-800'
        });

        setTimeout(() => {
            toast({
                title: "¡Reporte Listo!",
                description: `Tu reporte ha sido "descargado".`,
                className: 'bg-green-100 text-green-800'
            });
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-8"
        >
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Generador de Reportes Avanzados</h2>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Obtén información detallada sobre la plataforma.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <FileText className="mr-2 h-4 w-4" />
                        Tipo de Reporte
                    </label>
                    <Select value={reportType} onValueChange={setReportType}>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona un reporte" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="professionals">Profesionales</SelectItem>
                            <SelectItem value="revenue">Ingresos</SelectItem>
                            <SelectItem value="usage">Uso de la Plataforma</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        Rango de Fechas
                    </label>
                    <DateRangeSelector value={dateRange} onChange={setDateRange} />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                        <Filter className="mr-2 h-4 w-4" />
                        Formato
                    </label>
                    <Select value={format} onValueChange={setFormat}>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona un formato" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="csv">CSV</SelectItem>
                            <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="text-center pt-4">
                <Button size="lg" onClick={handleGenerateReport} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                    <Download className="mr-2 h-5 w-5" />
                    Generar y Descargar Reporte
                </Button>
            </div>
        </motion.div>
    );
};

export default ReportGenerator;