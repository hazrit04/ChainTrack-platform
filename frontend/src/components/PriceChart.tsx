import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

interface PriceChartProps {
  timestamps: number[];
  prices: number[];
  isLoading: boolean;
  isEmpty: boolean;
  error: string | null;
}

const PriceChart: React.FC<PriceChartProps> = ({ timestamps, prices, isLoading, isEmpty, error }) => {
  const options: Highcharts.Options = {
    title: {
      text: undefined,
    },
    credits: {
      enabled: false,
    },
    chart: {
      type: 'line',
      height: 350,
      backgroundColor: 'transparent',
    },
    xAxis: {
      type: 'datetime',
      labels: {
        format: '{value:%b %d}',
        style: {
          color: '#6B7280',
        },
      },
      gridLineColor: '#E5E7EB',
      gridLineWidth: 1,
    },
    yAxis: {
      title: {
        text: 'Price (USD)',
        style: {
          color: '#6B7280',
        },
      },
      labels: {
        formatter: function () {
          const value = this.value as number;
          if (value >= 1000) {
            return `$${value.toLocaleString()}`;
          } else if (value >= 1) {
            return `$${value.toFixed(2)}`;
          } else {
            return `$${value.toFixed(4)}`;
          }
        },
        style: {
          color: '#6B7280',
        },
      },
      gridLineColor: '#E5E7EB',
      gridLineWidth: 1,
    },
    series: [
      {
        name: 'Price',
        data: timestamps.map((timestamp, index) => [timestamp, prices[index]]),
        color: '#0EA5E9',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
    ],
    tooltip: {
      formatter: function () {
        const date = new Date(this.x as number);
        const value = this.y as number;
        return `<b>${date.toLocaleDateString()}</b><br/>Price: $${value.toLocaleString()}`;
      },
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#E5E7EB',
      borderRadius: 8,
      shadow: true,
    },
    legend: {
      enabled: false,
    },
    responsive: {
      rules: [
        {
          condition: {
            maxWidth: 500,
          },
          chartOptions: {
            chart: {
              height: 250,
            },
          },
        },
      ],
    },
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center" style={{ height: 350 }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading price data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center bg-red-50" style={{ height: 350 }}>
        <div className="text-center">
          <p className="text-red-600 font-medium">⚠️ {error}</p>
          <p className="text-gray-600 text-sm mt-2">Please try again later</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center bg-gray-50" style={{ height: 350 }}>
        <div className="text-center">
          <p className="text-gray-600 text-lg">📊 No price data available</p>
          <p className="text-gray-500 text-sm mt-2">Try selecting a different pair or date range</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Price History</h3>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default PriceChart;
