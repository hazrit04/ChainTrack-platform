import React from 'react';
import type { Pair } from '../types';
import { availablePairs } from '../mocks/analytics';

interface PairSelectorProps {
  selectedPair: Pair | null;
  onSelect: (pair: Pair) => void;
}

const PairSelector: React.FC<PairSelectorProps> = ({ selectedPair, onSelect }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [coinId, vsCurrency] = e.target.value.split('-');
    const pair = availablePairs.find(
      (p) => p.coinId === coinId && p.vsCurrency === vsCurrency
    );
    if (pair) {
      onSelect(pair);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="pair-select" className="text-sm font-medium text-gray-700">
        Trading Pair
      </label>
      <select
        id="pair-select"
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
        value={selectedPair ? `${selectedPair.coinId}-${selectedPair.vsCurrency}` : ''}
        onChange={handleChange}
      >
        <option value="" disabled>
          Select a pair
        </option>
        {availablePairs.map((pair) => (
          <option key={`${pair.coinId}-${pair.vsCurrency}`} value={`${pair.coinId}-${pair.vsCurrency}`}>
            {pair.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PairSelector;
