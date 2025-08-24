import React from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface TimePickerProps {
  selectedTime: string;
  onChange: (time: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ selectedTime, onChange, className = '' }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`${className} relative`} aria-label="Time picker">
      <input
        type="time"
        value={selectedTime}
        onChange={handleChange}
        className="border rounded p-2 w-full"
      />
    </div>
  );
};

TimePicker.propTypes = {
  selectedTime: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string
};

export default TimePicker;
