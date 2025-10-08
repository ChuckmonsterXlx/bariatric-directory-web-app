import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const DateRangeSelector = ({ value, onChange }) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[180px] bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white">
        <SelectValue placeholder="Selecciona un rango" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="last_7_days">Últimos 7 días</SelectItem>
        <SelectItem value="last_30_days">Últimos 30 días</SelectItem>
        <SelectItem value="last_90_days">Últimos 90 días</SelectItem>
        <SelectItem value="this_year">Este año</SelectItem>
        <SelectItem value="all_time">Todo el tiempo</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default DateRangeSelector;