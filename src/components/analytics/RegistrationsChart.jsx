import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Ene', Registros: 4 },
  { name: 'Feb', Registros: 3 },
  { name: 'Mar', Registros: 5 },
  { name: 'Abr', Registros: 4 },
  { name: 'May', Registros: 6 },
  { name: 'Jun', Registros: 8 },
  { name: 'Jul', Registros: 7 },
];

const RegistrationsChart = () => {
  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '0.75rem',
            }}
          />
          <Line type="monotone" dataKey="Registros" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegistrationsChart;