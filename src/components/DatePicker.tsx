import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface DatePickerProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange, className = '' }) => {
  return (
    <div className={`${className} relative`} aria-label="Date picker">
      <DatePicker
        selected={selectedDate}
        onChange={onChange}
        className="border rounded p-2"
      />
    </div>
  );
};

CustomDatePicker.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string
};

export default CustomDatePicker;
