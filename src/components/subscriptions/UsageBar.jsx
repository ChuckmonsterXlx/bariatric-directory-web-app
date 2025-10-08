import React from 'react';
import { Progress } from '@/components/ui/progress';

const UsageBar = ({ label, used, limit }) => {
  const isUnlimited = limit === 999;
  const percentage = isUnlimited ? 100 : Math.round((used / limit) * 100);

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-sm text-gray-500">
          {isUnlimited ? (
            <span className="font-bold text-purple-600">Ilimitado</span>
          ) : (
            <>
              <span className="font-bold text-gray-800">{used}</span> / {limit}
            </>
          )}
        </p>
      </div>
      <Progress value={percentage} className={isUnlimited ? 'bg-purple-200' : ''} />
    </div>
  );
};

export default UsageBar;