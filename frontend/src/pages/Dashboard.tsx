import React, { useState, useEffect } from 'react';
import type { Pair, DateRange, LoadingState, MetricsData, AnalyticsData } from '../types';
import {
  PairSelector,
  DateRangePicker,
  MetricsCard,
  PriceChart,
  VolumeChart,
} from '../components';
import {
  getMockAnalytics,
  getMockMetrics,
  simulateDelay,
  maybeSimulateError,
} from '../mocks/analytics';
import { formatCurrency, formatVolume, formatMarketCap } from '../utils/formatting';

const Dashboard: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<Pair | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>(() => {
    const to = new Date();
    const from = new Date();
    from.setDate(to.getDate() - 7);
    from.setHours(0, 0, 0, 0);
    to.setHours(23, 59, 59, 999);
    return { from, to };
  });

  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [metricsState, setMetricsState] = useState<LoadingState>('idle');
  const [analyticsState, setAnalyticsState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchMetrics = async () => {
      if (!selectedPair) { setMetrics(null); setMetricsState('idle'); return; }
      if (!cancelled) { setMetricsState('loading'); setError(null); }
      try {
        await simulateDelay();
        maybeSimulateError();
        const data = getMockMetrics(selectedPair.coinId, selectedPair.vsCurrency);
        if (!cancelled) { setMetrics(data); setMetricsState('success'); }
      } catch (err) {
        if (!cancelled) { setError(err instanceof Error ? err.message : 'Failed to fetch metrics'); setMetricsState('error'); }
      }
    };
    fetchMetrics();
    return () => { cancelled = true; };
  }, [selectedPair]);

  useEffect(() => {
    let cancelled = false;
    const fetchAnalytics = async () => {
      if (!selectedPair) { setAnalytics(null); setAnalyticsState('idle'); return; }
      if (!cancelled) { setAnalyticsState('loading'); setError(null); }
      try {
        await simulateDelay(500, 1000);
        maybeSimulateError();
        const data = getMockAnalytics(selectedPair.coinId, selectedPair.vsCurrency, dateRange.from, dateRange.to);
        if (!cancelled) {
          if (data.prices.length === 0) { setAnalyticsState('empty'); }
          else { setAnalytics(data); setAnalyticsState('success'); }
        }
      } catch (err) {
        if (!cancelled) { setError(err instanceof Error ? err.message : 'Failed to fetch analytics'); setAnalyticsState('error'); }
      }
    };
    fetchAnalytics();
    return () => { cancelled = true; };
  }, [selectedPair, dateRange]);

  return (
    <div className="relative min-h-screen">
      {/* Layered background */}
      <div className="bg-layers" />
      <div className="bg-layers noise" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Logo mark */}
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xs tracking-tight">CT</span>
                </div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 blur-sm -z-10" />
              </div>
              <div>
                <h1 className="text-base font-semibold tracking-tight">
                  Chain<span className="text-gradient">Track</span>
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-medium text-white/40 tracking-wide">LIVE · MOCK</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
          {/* Hero section when no pair selected */}
          {!selectedPair && (
            <div className="py-32 text-center entrance">
              <div className="max-w-lg mx-auto">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-6">
                  <svg className="w-7 h-7 text-white/15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight mb-2">
                  Select a <span className="text-gradient">pair</span> to begin
                </h2>
                <p className="text-white/25 text-sm leading-relaxed max-w-sm mx-auto">
                  Choose a trading pair above to explore price action and volume with clarity.
                </p>
              </div>
            </div>
          )}

          {/* Dashboard */}
          {selectedPair && (
            <>
              {/* Controls */}
              <div className="premium-card p-6 entrance">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1">
                    <PairSelector selectedPair={selectedPair} onSelect={setSelectedPair} />
                  </div>
                  <div className="divider hidden lg:block" />
                  <div className="flex-1">
                    <DateRangePicker dateRange={dateRange} onChange={setDateRange} />
                  </div>
                </div>
              </div>

              {/* Metrics */}
              {metricsState === 'success' && metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 entrance">
                  <MetricsCard
                    label="Price"
                    value={formatCurrency(metrics.currentPrice)}
                    change={metrics.priceChangePercentage24h}
                    hero
                  />
                  <MetricsCard label="24h High" value={formatCurrency(metrics.high24h)} />
                  <MetricsCard label="24h Low" value={formatCurrency(metrics.low24h)} />
                  <MetricsCard label="24h Volume" value={formatVolume(metrics.volume24h)} />
                  <MetricsCard label="Market Cap" value={formatMarketCap(metrics.marketCap)} />
                </div>
              )}

              {/* Loading skeleton */}
              {metricsState === 'loading' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="premium-card p-5">
                      <div className="h-3 shimmer rounded w-1/2 mb-3" />
                      <div className="h-7 shimmer rounded w-3/4 mb-2" />
                      <div className="h-3 shimmer rounded w-1/3" />
                    </div>
                  ))}
                </div>
              )}

              {/* Error */}
              {metricsState === 'error' && (
                <div className="premium-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
                      <span className="text-red-400 text-sm">!</span>
                    </div>
                    <div>
                      <p className="text-red-400/80 text-sm font-medium">Failed to load metrics</p>
                      <p className="text-white/20 text-xs mt-0.5">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Charts */}
              <div className="space-y-4">
                <PriceChart
                  timestamps={analytics?.timestamps || []}
                  prices={analytics?.prices || []}
                  isLoading={analyticsState === 'loading'}
                  isEmpty={analyticsState === 'empty'}
                  error={analyticsState === 'error' ? error : null}
                />
                <VolumeChart
                  timestamps={analytics?.timestamps || []}
                  volumes={analytics?.volumes || []}
                  isLoading={analyticsState === 'loading'}
                  isEmpty={analyticsState === 'empty'}
                  error={analyticsState === 'error' ? error : null}
                />
              </div>
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.04] mt-8">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
            <p className="text-[11px] text-white/15 tracking-wider uppercase">ChainTrack · Iteration 1</p>
            <p className="text-[11px] text-white/15 tracking-wider uppercase">Mock Data</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
