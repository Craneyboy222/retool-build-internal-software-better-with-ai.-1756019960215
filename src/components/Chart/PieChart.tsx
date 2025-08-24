import React from 'react';
import { Pie } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  ariaLabel?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  return (
    <div role="img" aria-label={ariaLabel || 'Pie chart'} className="flex justify-center items-center h-full">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
