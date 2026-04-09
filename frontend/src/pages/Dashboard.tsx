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

  // Fetch metrics when selected pair changes
  useEffect(() => {
    if (!selectedPair) {
      setMetrics(null);
      setMetricsState('idle');
      return;
    }

    const fetchMetrics = async () => {
      setMetricsState('loading');
      setError(null);

      try {
        await simulateDelay();
        maybeSimulateError();
        const data = getMockMetrics(selectedPair.coinId, selectedPair.vsCurrency);
        setMetrics(data);
        setMetricsState('success');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch metrics');
        setMetricsState('error');
      }
    };

    fetchMetrics();
  }, [selectedPair]);

  // Fetch analytics when selected pair or date range changes
  useEffect(() => {
    if (!selectedPair) {
      setAnalytics(null);
      setAnalyticsState('idle');
      return;
    }

    const fetchAnalytics = async () => {
      setAnalyticsState('loading');
      setError(null);

      try {
        await simulateDelay(500, 1000);
        maybeSimulateError();
        const data = getMockAnalytics(
          selectedPair.coinId,
          selectedPair.vsCurrency,
          dateRange.from,
          dateRange.to
        );

        if (data.prices.length === 0) {
          setAnalyticsState('empty');
        } else {
          setAnalytics(data);
          setAnalyticsState('success');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch analytics');
        setAnalyticsState('error');
      }
    };

    fetchAnalytics();
  }, [selectedPair, dateRange]);

  const formatCurrency = (value: number): string => {
    if (value >= 1000) {
      return `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (value >= 1) {
      return `$${value.toFixed(2)}`;
    } else {
      return `$${value.toFixed(6)}`;
    }
  };

  const formatVolume = (value: number): string => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(2)}M`;
    } else if (value >= 1e3) {
      return `$${(value / 1e3).toFixed(2)}K`;
    } else {
      return `$${value.toFixed(2)}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">₿</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ChainTrack</h1>
              <p className="text-sm text-gray-600">Calm crypto analytics</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PairSelector selectedPair={selectedPair} onSelect={setSelectedPair} />
            <DateRangePicker dateRange={dateRange} onChange={setDateRange} />
          </div>
        </div>

        {/* No pair selected state */}
        {!selectedPair && (
          <div className="bg-white rounded-lg shadow-md p-6 text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">📈</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Welcome to ChainTrack
              </h2>
              <p className="text-gray-600">
                Select a trading pair above to view price and volume analytics
              </p>
            </div>
          </div>
        )}

        {/* Dashboard with selected pair */}
        {selectedPair && (
          <>
            {/* Metrics Cards */}
            {metricsState === 'success' && metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <MetricsCard
                  title="Current Price"
                  value={formatCurrency(metrics.currentPrice)}
                  change={metrics.priceChangePercentage24h}
                  icon="💰"
                />
                <MetricsCard
                  title="24h High"
                  value={formatCurrency(metrics.high24h)}
                  icon="📈"
                />
                <MetricsCard
                  title="24h Low"
                  value={formatCurrency(metrics.low24h)}
                  icon="📉"
                />
                <MetricsCard
                  title="24h Volume"
                  value={formatVolume(metrics.volume24h)}
                  icon="📊"
                />
              </div>
            )}

            {/* Metrics loading state */}
            {metricsState === 'loading' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                    <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Metrics error state */}
            {metricsState === 'error' && (
              <div className="bg-white rounded-lg shadow-md p-6 bg-red-50 mb-8">
                <div className="text-center">
                  <p className="text-red-600 font-medium">⚠️ Failed to load metrics</p>
                  <p className="text-gray-600 text-sm mt-2">{error}</p>
                </div>
              </div>
            )}

            {/* Charts */}
            <div className="space-y-6">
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
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            ChainTrack — Built with calm clarity • Mock data mode (Iteration 1)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
