export interface AnalyticsData {
  timestamps: number[];
  prices: number[];
  volumes: number[];
}

export interface Pair {
  coinId: string;
  vsCurrency: string;
  label: string;
}

export interface MetricsData {
  currentPrice: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCap: number;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error' | 'empty';
