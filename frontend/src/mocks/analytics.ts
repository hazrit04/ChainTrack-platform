import type { AnalyticsData, MetricsData } from '../types';

// Helper to generate deterministic random data
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Available pairs for selection
export const availablePairs = [
  { coinId: 'bitcoin', vsCurrency: 'usd', label: 'Bitcoin / USD' },
  { coinId: 'ethereum', vsCurrency: 'usd', label: 'Ethereum / USD' },
  { coinId: 'ethereum', vsCurrency: 'btc', label: 'Ethereum / BTC' },
  { coinId: 'cardano', vsCurrency: 'usd', label: 'Cardano / USD' },
  { coinId: 'solana', vsCurrency: 'usd', label: 'Solana / USD' },
];

// Base prices for different pairs (deterministic)
const basePrices: Record<string, number> = {
  'bitcoin-usd': 45000,
  'ethereum-usd': 2800,
  'ethereum-btc': 0.062,
  'cardano-usd': 0.55,
  'solana-usd': 98,
};

// Generate mock analytics data for a given pair and date range
export function getMockAnalytics(
  coinId: string,
  vsCurrency: string,
  from: Date,
  to: Date
): AnalyticsData {
  const key = `${coinId}-${vsCurrency}`;
  const basePrice = basePrices[key] || 100;
  const seed = coinId.length * 1000 + vsCurrency.length * 100;
  const random = seededRandom(seed);

  const millisecondsInDay = 24 * 60 * 60 * 1000;
  const daysDiff = Math.ceil((to.getTime() - from.getTime()) / millisecondsInDay);
  const dataPoints = Math.min(Math.max(daysDiff * 24, 24), 720); // Max 720 points (30 days hourly)
  const interval = (to.getTime() - from.getTime()) / (dataPoints - 1);

  const timestamps: number[] = [];
  const prices: number[] = [];
  const volumes: number[] = [];

  let currentPrice = basePrice;

  for (let i = 0; i < dataPoints; i++) {
    const timestamp = from.getTime() + i * interval;
    timestamps.push(timestamp);

    // Random walk with mean reversion
    const changePercent = (random() - 0.5) * 0.04; // ±2% max change
    const meanReversion = (basePrice - currentPrice) / basePrice * 0.01;
    currentPrice = currentPrice * (1 + changePercent + meanReversion);
    currentPrice = Math.max(currentPrice, basePrice * 0.8); // Floor at 80% of base
    currentPrice = Math.min(currentPrice, basePrice * 1.2); // Cap at 120% of base

    prices.push(Number(currentPrice.toFixed(6)));

    // Volume inversely correlated with price stability
    const baseVolume = basePrice * 1000000;
    const volumeNoise = random() * 0.5 + 0.5;
    volumes.push(Number((baseVolume * volumeNoise).toFixed(2)));
  }

  return { timestamps, prices, volumes };
}

// Generate mock metrics data
export function getMockMetrics(coinId: string, vsCurrency: string): MetricsData {
  const key = `${coinId}-${vsCurrency}`;
  const basePrice = basePrices[key] || 100;
  const seed = coinId.length * 5000 + vsCurrency.length * 500;
  const random = seededRandom(seed);

  const priceChange24h = (random() - 0.5) * basePrice * 0.1;
  const priceChangePercentage24h = (priceChange24h / basePrice) * 100;

  return {
    currentPrice: Number(basePrice.toFixed(6)),
    priceChange24h: Number(priceChange24h.toFixed(6)),
    priceChangePercentage24h: Number(priceChangePercentage24h.toFixed(2)),
    high24h: Number((basePrice * (1 + random() * 0.03)).toFixed(6)),
    low24h: Number((basePrice * (1 - random() * 0.03)).toFixed(6)),
    volume24h: Number((basePrice * 1500000 * (random() * 0.5 + 0.75)).toFixed(2)),
    marketCap: Number((basePrice * 19000000).toFixed(2)),
  };
}

// Simulate network delay
export function simulateDelay(minMs = 300, maxMs = 800): Promise<void> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

// Simulate occasional errors (5% chance)
export function maybeSimulateError(): void {
  if (Math.random() < 0.05) {
    throw new Error('Failed to fetch data. Please try again.');
  }
}
