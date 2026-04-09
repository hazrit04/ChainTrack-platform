import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { formatVolumeAxis } from '../utils/formatting';

interface VolumeChartProps {
  timestamps: number[];
  volumes: number[];
  isLoading: boolean;
  isEmpty: boolean;
  error: string | null;
}

const VolumeChart: React.FC<VolumeChartProps> = ({ timestamps, volumes, isLoading, isEmpty, error }) => {
  const options: Highcharts.Options = {
    title: { text: undefined },
    credits: { enabled: false },
    chart: {
      type: 'column',
      height: 220,
      backgroundColor: 'transparent',
      style: { fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif' },
    },
    xAxis: {
      type: 'datetime',
      labels: { style: { color: 'rgba(255,255,255,0.25)', fontSize: '10px', fontWeight: '500' } },
      gridLineColor: 'transparent',
      lineColor: 'rgba(255,255,255,0.06)',
      tickColor: 'rgba(255,255,255,0.06)',
    },
    yAxis: {
      title: { text: undefined },
      labels: {
        formatter: function () { return formatVolumeAxis(this.value as number); },
        style: { color: 'rgba(255,255,255,0.25)', fontSize: '10px', fontWeight: '500' },
      },
      gridLineColor: 'rgba(255,255,255,0.03)',
      gridLineWidth: 1,
      lineColor: 'rgba(255,255,255,0.06)',
      tickColor: 'rgba(255,255,255,0.06)',
    },
    plotOptions: {
      column: {
        borderWidth: 0,
        borderRadius: 3,
        color: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(139, 92, 246, 0.5)'],
            [1, 'rgba(139, 92, 246, 0.1)'],
          ],
        },
      },
    },
    series: [
      {
        name: 'Volume',
        type: 'column',
        data: timestamps.map((timestamp, index) => [timestamp, volumes[index]]),
      },
    ],
    tooltip: {
      formatter: function () {
        const date = new Date(this.x as number);
        const value = this.y as number;
        let f: string;
        if (value >= 1e9) f = `$${(value / 1e9).toFixed(2)}B`;
        else if (value >= 1e6) f = `$${(value / 1e6).toFixed(2)}M`;
        else if (value >= 1e3) f = `$${(value / 1e3).toFixed(2)}K`;
        else f = `$${value.toFixed(2)}`;
        return `<span style="color:rgba(255,255,255,0.5);font-size:11px">${date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span><br/><span style="color:#a78bfa;font-weight:600;font-size:13px">${f}</span>`;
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
        chartOptions: { chart: { height: 180 } },
      }],
    },
  };

  if (isLoading) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 220 }}>
        <div className="text-center">
          <div className="w-5 h-5 border-2 border-white/[0.06] border-t-violet-500/60 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/20 text-xs tracking-wide">Loading volume data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 220 }}>
        <div className="text-center">
          <p className="text-red-400/80 text-sm font-medium">Failed to load</p>
          <p className="text-white/20 text-xs mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="premium-card p-8 flex items-center justify-center" style={{ height: 220 }}>
        <p className="text-white/20 text-sm">No data for this range</p>
      </div>
    );
  }

  return (
    <div className="premium-card p-6 entrance">
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/25 mb-6">
        Volume
      </h3>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default VolumeChart;
