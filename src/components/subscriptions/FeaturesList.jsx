import React from 'react';
import { Check } from 'lucide-react';

const FeaturesList = ({ features }) => {
  return (
    <ul className="space-y-3 text-sm">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <div className="bg-green-100 rounded-full p-0.5 mr-3 mt-1 flex-shrink-0">
            <Check className="h-3 w-3 text-green-600" />
          </div>
          <span className="text-gray-700">{feature}</span>
        </li>
      ))}
    </ul>
  );
};

export default FeaturesList;