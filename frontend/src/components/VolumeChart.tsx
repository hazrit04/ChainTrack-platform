import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

interface VolumeChartProps {
  timestamps: number[];
  volumes: number[];
  isLoading: boolean;
  isEmpty: boolean;
  error: string | null;
}

const VolumeChart: React.FC<VolumeChartProps> = ({ timestamps, volumes, isLoading, isEmpty, error }) => {
  const options: Highcharts.Options = {
    title: {
      text: undefined,
    },
    credits: {
      enabled: false,
    },
    chart: {
      type: 'area',
      height: 250,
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
        text: 'Volume',
        style: {
          color: '#6B7280',
        },
      },
      labels: {
        formatter: function () {
          const value = this.value as number;
          if (value >= 1e9) {
            return `$${(value / 1e9).toFixed(1)}B`;
          } else if (value >= 1e6) {
            return `$${(value / 1e6).toFixed(1)}M`;
          } else if (value >= 1e3) {
            return `$${(value / 1e3).toFixed(1)}K`;
          } else {
            return `$${value.toFixed(2)}`;
          }
        },
        style: {
          color: '#6B7280',
        },
      },
      gridLineColor: '#E5E7EB',
      gridLineWidth: 1,
    },
    plotOptions: {
      area: {
        fillOpacity: 0.3,
        color: '#10B981',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
    },
    series: [
      {
        name: 'Volume',
        data: timestamps.map((timestamp, index) => [timestamp, volumes[index]]),
        color: '#10B981',
        fillOpacity: 0.3,
      },
    ],
    tooltip: {
      formatter: function () {
        const date = new Date(this.x as number);
        const value = this.y as number;
        let formattedValue;
        if (value >= 1e9) {
          formattedValue = `$${(value / 1e9).toFixed(2)}B`;
        } else if (value >= 1e6) {
          formattedValue = `$${(value / 1e6).toFixed(2)}M`;
        } else if (value >= 1e3) {
          formattedValue = `$${(value / 1e3).toFixed(2)}K`;
        } else {
          formattedValue = `$${value.toFixed(2)}`;
        }
        return `<b>${date.toLocaleDateString()}</b><br/>Volume: ${formattedValue}`;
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
              height: 200,
            },
          },
        },
      ],
    },
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center" style={{ height: 250 }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading volume data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center bg-red-50" style={{ height: 250 }}>
        <div className="text-center">
          <p className="text-red-600 font-medium">⚠️ {error}</p>
          <p className="text-gray-600 text-sm mt-2">Please try again later</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center bg-gray-50" style={{ height: 250 }}>
        <div className="text-center">
          <p className="text-gray-600 text-lg">📊 No volume data available</p>
          <p className="text-gray-500 text-sm mt-2">Try selecting a different pair or date range</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Volume History</h3>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default VolumeChart;
