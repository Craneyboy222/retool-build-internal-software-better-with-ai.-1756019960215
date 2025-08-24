import React, { useState } from 'react';

interface RatingProps {
  max: number;
  onRate: (rating: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ max, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRate = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {[...Array(max)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRate(index + 1)}
          className={`p-1 ${index < rating ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};
