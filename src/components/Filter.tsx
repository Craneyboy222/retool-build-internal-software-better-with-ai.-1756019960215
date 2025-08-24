import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string) => void;
}

export const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <div className="flex space-x-4" aria-label="Filter options">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          className="bg-gray-200 p-2 rounded hover:bg-gray-300"
        >
          {option}
        </button>
      ))}
    </div>
  );
};
