import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../context/ThemeContext';
import { Spin, Empty } from 'antd';

interface ChartWrapperProps {
  type: 'line' | 'area' | 'bar' | 'pie' | 'donut' | 'radialBar' | 'scatter' | 'bubble' | 'heatmap' | 'candlestick' | 'boxPlot' | 'radar' | 'polarArea' | 'rangeBar' | 'treemap';
  series: any[];
  options?: ApexOptions;
  height?: number | string;
  loading?: boolean;
  isEmpty?: boolean;
  title?: string;
}

const ChartWrapper: React.FC<ChartWrapperProps> = ({
  type,
  series,
  options = {},
  height = 350,
  loading = false,
  isEmpty = false,
  title
}) => {
  const { currentTheme, chartColors } = useTheme();
  const isDark = currentTheme === 'professional-dark';
  const isGlass = currentTheme === 'glass';

  const defaultOptions: ApexOptions = {
    chart: {
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
      background: 'transparent',
      foreColor: isDark ? '#8c8c8c' : (isGlass ? '#434343' : '#595959'),
      fontFamily: 'inherit',
    },
    colors: chartColors,
    theme: {
      mode: isDark ? 'dark' : 'light',
    },
    grid: {
      borderColor: isDark ? '#303030' : (isGlass ? 'rgba(0,0,0,0.05)' : '#f0f0f0'),
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light',
    },
    legend: {
      labels: {
        colors: isDark ? '#ffffff' : (isGlass ? '#141414' : '#000000'),
      },
    },
    xaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
  };

  // Deep merge options
  const mergedOptions: ApexOptions = {
    ...defaultOptions,
    ...options,
    chart: {
      ...defaultOptions.chart,
      ...options.chart,
    },
    xaxis: {
      ...defaultOptions.xaxis,
      ...options.xaxis,
    },
    yaxis: Array.isArray(options.yaxis) 
      ? options.yaxis 
      : {
          ...defaultOptions.yaxis as any,
          ...options.yaxis as any,
        },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ height }}>
        <Spin tip="Loading chart..." />
      </div>
    );
  }

  if (isEmpty || !series || series.length === 0) {
    return (
      <div className="flex items-center justify-center" style={{ height }}>
        <Empty description="No data available" />
      </div>
    );
  }

  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <Chart
        options={mergedOptions}
        series={series}
        type={type}
        height={height}
      />
    </div>
  );
};

export default ChartWrapper;
