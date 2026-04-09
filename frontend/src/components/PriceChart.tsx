import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { formatPriceAxis } from '../utils/formatting';

interface PriceChartProps {
  timestamps: number[];
  prices: number[];
  isLoading: boolean;
  isEmpty: boolean;
  error: string | null;
}

const PriceChart: React.FC<PriceChartProps> = ({ timestamps, prices, isLoading, isEmpty, error }) => {
  const options: Highcharts.Options = {
    title: { text: undefined },
    credits: { enabled: false },
    chart: {
      type: 'area',
      height: 420,
      backgroundColor: 'transparent',
      style: { fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif' },
    },
    xAxis: {
      type: 'datetime',
      labels: { style: { color: 'rgba(255,255,255,0.25)', fontSize: '10px', fontWeight: '500' } },
      gridLineColor: 'rgba(255,255,255,0.03)',
      gridLineWidth: 1,
      lineColor: 'rgba(255,255,255,0.06)',
      tickColor: 'rgba(255,255,255,0.06)',
    },
    yAxis: {
      title: { text: undefined },
      labels: {
        formatter: function () { return formatPriceAxis(this.value as number); },
        style: { color: 'rgba(255,255,255,0.25)', fontSize: '10px', fontWeight: '500' },
      },
      gridLineColor: 'rgba(255,255,255,0.03)',
      gridLineWidth: 1,
      lineColor: 'rgba(255,255,255,0.06)',
      tickColor: 'rgba(255,255,255,0.06)',
    },
    series: [
      {
        name: 'Price',
        data: timestamps.map((timestamp, index) => [timestamp, prices[index]]),
        color: '#8b5cf6',
        fillOpacity: 0.08,
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(139, 92, 246, 0.2)'],
            [1, 'rgba(139, 92, 246, 0.0)'],
          ],
        },
        lineWidth: 2,
        marker: { enabled: false },
      },
    ],
    tooltip: {
      formatter: function () {
        const date = new Date(this.x as number);
        const value = this.y as number;
        return `<span style="color:rgba(255,255,255,0.5);font-size:11px">${date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span><br/><span style="color:#a78bfa;font-weight:600;font-size:13px">$${value.toLocaleString()}</span>`;
      },
      backgroundColor: 'rgba(9, 9, 11, 0.95)',
      borderColor: 'rgba(255,255,255,0.08)',
      borderRadius: 10,
      borderWidth: 1,
      shadow: false,
      style: { color: 'rgba(255,255,255,0.8)', fontSize: '12px' },
    },
    legend: { enabled: false },
    responsive: {
      rules: [{
        condition: { maxWidth: 500 },
        chartOptions: { chart: { height: 300 } },
      }],
    },
  };

  if (isLoading) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 420 }}>
        <div className="text-center">
          <div className="w-6 h-6 border-2 border-white/[0.06] border-t-violet-500/60 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/20 text-xs tracking-wide">Loading price data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 420 }}>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-3">
            <span className="text-red-400 text-sm">!</span>
          </div>
          <p className="text-red-400/80 text-sm font-medium">Failed to load</p>
          <p className="text-white/20 text-xs mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 420 }}>
        <p className="text-white/20 text-sm">No data for this range</p>
      </div>
    );
  }

  return (
    <div className="premium-card p-6 entrance">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/25">
          Price History
        </h3>
        <div className="flex items-center gap-2">
          <div className="glow-dot" />
          <span className="text-[10px] font-medium tracking-wider text-white/20 uppercase">Updated</span>
        </div>
      </div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default PriceChart;
