import React from 'react';
import type { Pair } from '../types';
import { availablePairs } from '../mocks/analytics';

interface PairSelectorProps {
  selectedPair: Pair | null;
  onSelect: (pair: Pair) => void;
}

const PairSelector: React.FC<PairSelectorProps> = ({ selectedPair, onSelect }) => {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30">
        Trading Pair
      </label>
      <div className="flex flex-wrap gap-2">
        {availablePairs.map((pair) => {
          const active =
            selectedPair?.coinId === pair.coinId &&
            selectedPair?.vsCurrency === pair.vsCurrency;
          return (
            <button
              key={`${pair.coinId}-${pair.vsCurrency}`}
              onClick={() => onSelect(pair)}
              className={`
                group relative px-4 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-500 ease-out overflow-hidden
                ${
                  active
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/70'
                }
              `}
            >
              {/* Active background */}
              {active && (
                <div className="absolute inset-0 bg-white/[0.08] rounded-xl" />
              )}
              {/* Active gradient border */}
              {active && (
                <div className="absolute inset-0 rounded-xl p-[1px]">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/40 via-pink-500/30 to-transparent" style={{ WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
                </div>
              )}
              {/* Hover border */}
              {!active && (
                <div className="absolute inset-0 rounded-xl border border-white/[0.06] group-hover:border-white/[0.12] transition-colors duration-500" />
              )}
              <span className="relative">{pair.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PairSelector;
