import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'CDMX', Profesionales: 35 },
  { name: 'Jalisco', Profesionales: 22 },
  { name: 'Nuevo León', Profesionales: 18 },
  { name: 'B. California', Profesionales: 15 },
  { name: 'Yucatán', Profesionales: 12 },
  { name: 'Puebla', Profesionales: 9 },
  { name: 'Querétaro', Profesionales: 7 },
];

const GeographicDistribution = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" stroke="#9ca3af" fontSize={12} />
          <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={12} width={80} />
          <Tooltip
            cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }}
            contentStyle={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '0.75rem',
            }}
          />
          <Bar dataKey="Profesionales" fill="#8884d8" barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GeographicDistribution;