import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: string;
}

export const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200"
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className="p-4 bg-white">{content}</div>}
    </div>
  );
};
