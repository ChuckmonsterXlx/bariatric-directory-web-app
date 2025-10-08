import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mar', Ingresos: 24000 },
  { name: 'Abr', Ingresos: 28000 },
  { name: 'May', Ingresos: 29500 },
  { name: 'Jun', Ingresos: 32000 },
  { name: 'Jul', Ingresos: 31000 },
  { name: 'Ago', Ingresos: 35890 },
];

const RevenueChart = () => {
  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
          <YAxis
            stroke="#9ca3af"
            fontSize={12}
            tickFormatter={(value) => `$${(value / 1000)}k`}
          />
          <Tooltip
            formatter={(value) => [`$${value.toLocaleString('es-MX')}`, 'Ingresos']}
            cursor={{ fill: 'rgba(130, 202, 157, 0.2)' }}
            contentStyle={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '0.75rem',
            }}
          />
          <Bar dataKey="Ingresos" fill="#82ca9d" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;