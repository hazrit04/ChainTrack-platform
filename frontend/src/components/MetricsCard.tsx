import React from 'react';

interface MetricsCardProps {
  label: string;
  value: string;
  change?: number;
  hero?: boolean;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ label, value, change, hero }) => {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="premium-card p-5 accent-line">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/25 mb-2">
        {label}
      </p>
      <p className={`font-semibold tracking-tight tabular ${hero ? 'text-3xl text-gradient' : 'text-xl text-white/85'}`}>
        {value}
      </p>
      {change !== undefined && (
        <div className="flex items-center gap-1.5 mt-2">
          <div className={`w-1.5 h-1.5 rounded-full ${isPositive ? 'bg-emerald-400' : 'bg-red-400'}`} />
          <span
            className={`text-sm font-medium tabular ${
              isPositive ? 'text-emerald-400/80' : 'text-red-400/80'
            }`}
          >
            {isPositive ? '+' : ''}{change.toFixed(2)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default MetricsCard;
