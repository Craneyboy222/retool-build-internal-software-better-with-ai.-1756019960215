import React from 'react';
import { Line } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  ariaLabel?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const areaOptions: ChartOptions<'line'> = {
    ...options,
    elements: {
      line: {
        fill: true,
      },
    },
  };

  return (
    <div role="img" aria-label={ariaLabel || 'Area chart'} className="flex justify-center items-center h-full">
      <Line data={data} options={areaOptions} />
    </div>
  );
};

export default AreaChart;
