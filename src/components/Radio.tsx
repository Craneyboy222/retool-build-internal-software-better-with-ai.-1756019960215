import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        type="radio"
        className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
        {...props}
      />
      <label className="ml-2 block text-sm text-gray-700" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Radio;