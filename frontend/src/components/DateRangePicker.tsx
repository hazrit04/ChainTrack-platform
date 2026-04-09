import React from 'react';
import type { DateRange } from '../types';

interface DateRangePickerProps {
  dateRange: DateRange;
  onChange: (range: DateRange) => void;
}

const QUICK_RANGES = [
  { label: '24 Hours', days: 1 },
  { label: '7 Days', days: 7 },
  { label: '30 Days', days: 30 },
  { label: '90 Days', days: 90 },
];

const DateRangePicker: React.FC<DateRangePickerProps> = ({ dateRange, onChange }) => {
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
      <label className="text-sm font-medium text-gray-700">Date Range</label>
      
      {/* Quick range buttons */}
      <div className="flex gap-2 flex-wrap">
        {QUICK_RANGES.map(({ label, days }) => (
          <button
            key={days}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-3 rounded-md transition-colors text-sm"
            onClick={() => handleQuickRange(days)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Custom date range */}
      <div className="flex gap-3 items-end">
        <div className="flex-1">
          <label htmlFor="date-from" className="text-xs text-gray-600 mb-1 block">
            From
          </label>
          <input
            id="date-from"
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={dateRange.from.toISOString().split('T')[0]}
            onChange={handleFromChange}
          />
        </div>
        <div className="flex-1">
          <label htmlFor="date-to" className="text-xs text-gray-600 mb-1 block">
            To
          </label>
          <input
            id="date-to"
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={dateRange.to.toISOString().split('T')[0]}
            onChange={handleToChange}
          />
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
