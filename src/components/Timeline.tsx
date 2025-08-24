import React from 'react';

interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <ul className="timeline">
      {items.map((item, index) => (
        <li key={index} className="mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white">
              {item.time}
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;