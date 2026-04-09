import React from 'react';
import type { DateRange } from '../types';

interface DateRangePickerProps {
  dateRange: DateRange;
  onChange: (range: DateRange) => void;
}

const QUICK_RANGES = [
  { label: '24H', days: 1 },
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
];

const DateRangePicker: React.FC<DateRangePickerProps> = ({ dateRange, onChange }) => {
  const activeDays = Math.round(
    (dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 60 * 60 * 24)
  );

  const handleQuickRange = (days: number) => {
    const to = new Date();
    const from = new Date();
    from.setDate(to.getDate() - days);
    from.setHours(0, 0, 0, 0);
    to.setHours(23, 59, 59, 999);
    onChange({ from, to });
  };

  const handleFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const from = new Date(e.target.value);
    onChange({ ...dateRange, from });
  };

  const handleToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const to = new Date(e.target.value);
    onChange({ ...dateRange, to });
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30">
        Time Window
      </label>

      <div className="flex gap-1.5">
        {QUICK_RANGES.map(({ label, days }) => {
          const active = activeDays === days;
          return (
            <button
              key={days}
              className={`
                relative px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide
                transition-all duration-500 ease-out
                ${
                  active
                    ? 'text-white'
                    : 'text-white/35 hover:text-white/60'
                }
              `}
              onClick={() => handleQuickRange(days)}
            >
              {active && (
                <div className="absolute inset-0 bg-white/[0.08] rounded-xl" />
              )}
              <span className="relative">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3 items-end">
        <div className="flex-1">
          <input
            type="date"
            className="w-full px-3 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl
                       text-white/60 text-sm
                       hover:border-white/[0.14]
                       focus:outline-none focus:ring-1 focus:ring-violet-500/40 focus:border-transparent
                       transition-all duration-300"
            value={dateRange.from.toISOString().split('T')[0]}
            onChange={handleFromChange}
          />
        </div>
        <span className="text-white/15 text-sm pb-2 select-none font-light">—</span>
        <div className="flex-1">
          <input
            type="date"
            className="w-full px-3 py-2 bg-white/[0.04] border border-white/[0.08] rounded-xl
                       text-white/60 text-sm
                       hover:border-white/[0.14]
                       focus:outline-none focus:ring-1 focus:ring-violet-500/40 focus:border-transparent
                       transition-all duration-300"
            value={dateRange.to.toISOString().split('T')[0]}
            onChange={handleToChange}
          />
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
