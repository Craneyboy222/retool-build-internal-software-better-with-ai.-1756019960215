import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface CalendarProps {
  events: Array<any>;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className = '' }) => {
  return (
    <div className={`${className} relative`} role="application" aria-label="Calendar">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
      />
    </div>
  );
};

Calendar.propTypes = {
  events: PropTypes.array.isRequired,
  className: PropTypes.string
};

export default Calendar;
