import React from 'react';

interface MetricsCardProps {
  title: string;
  value: string;
  change?: number;
  icon?: string;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, change, icon }) => {
  const isPositive = change !== undefined && change >= 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change !== undefined && (
            <p
              className={`text-sm mt-2 ${
                isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'
              }`}
            >
              {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
            </p>
          )}
        </div>
        {icon && <span className="text-3xl opacity-20">{icon}</span>}
      </div>
    </div>
  );
};

export default MetricsCard;
