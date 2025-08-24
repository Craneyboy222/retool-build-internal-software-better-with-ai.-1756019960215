import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  delta?: string | number;
}

const Metric: React.FC<MetricProps> = ({ label, value, delta }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h4 className="text-sm font-medium text-gray-600">{label}</h4>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      {delta && <p className="text-sm text-gray-500">{delta}</p>}
    </div>
  );
};

export default Metric;