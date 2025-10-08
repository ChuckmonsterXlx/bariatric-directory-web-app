import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const SettingsForm = ({ category, values, onValueChange }) => {
    const handleSave = () => {
        toast({
            title: "Configuración Guardada (Simulación)",
            description: `Los ajustes de la categoría "${category.name}" han sido guardados.`,
            className: 'bg-green-100 text-green-800'
        });
    };

    const renderInput = (setting) => {
        const value = values[setting.key] ?? '';
        switch (setting.type) {
            case 'boolean':
                return (
                    <div className="flex items-center space-x-2 pt-2">
                        <Checkbox
                            id={setting.key}
                            checked={value}
                            onCheckedChange={(checked) => onValueChange(setting.key, checked)}
                        />
                        <Label htmlFor={setting.key} className="text-sm font-normal">
                            {value ? 'Habilitado' : 'Deshabilitado'}
                        </Label>
                    </div>
                );
            case 'currency':
                return <Input type="number" id={setting.key} value={value} onChange={(e) => onValueChange(setting.key, e.target.value)} placeholder="Ej: 499.00" />;
            case 'percentage':
                return <Input type="number" id={setting.key} value={value} onChange={(e) => onValueChange(setting.key, e.target.value)} placeholder="Ej: 10" />;
            case 'number':
                return <Input type="number" id={setting.key} value={value} onChange={(e) => onValueChange(setting.key, e.target.value)} placeholder="Ej: 5" />;
            default:
                return <Input type="text" id={setting.key} value={value} onChange={(e) => onValueChange(setting.key, e.target.value)} />;
        }
    };

    return (
        <motion.div
            key={category.name}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
        >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
            <div className="space-y-6">
                {category.settings.map((setting) => (
                    <div key={setting.key} className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
                        <Label htmlFor={setting.key} className="md:col-span-1 text-gray-700 dark:text-gray-300">{setting.label}</Label>
                        <div className="md:col-span-2">
                            {renderInput(setting)}
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-end pt-4">
                <Button onClick={handleSave}>Guardar Cambios</Button>
            </div>
        </motion.div>
    );
};

export default SettingsForm;