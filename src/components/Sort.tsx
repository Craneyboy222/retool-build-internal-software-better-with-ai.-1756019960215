import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (selected: string) => void;
}

export const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <div className="flex space-x-4" aria-label="Sort options">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSortChange(option)}
          className="bg-gray-200 p-2 rounded hover:bg-gray-300"
        >
          {option}
        </button>
      ))}
    </div>
  );
};
