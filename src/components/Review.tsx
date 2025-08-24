import React from 'react';

interface ReviewProps {
  rating: number;
  maxRating?: number;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5 }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0);

  return (
    <div aria-label={`Rating: ${rating} out of ${maxRating}`} role="img">
      {Array(fullStars)
        .fill(null)
        .map((_, index) => (
          <span key={`full-${index}`} className="text-yellow-500">★</span>
        ))}
      {halfStar && <span className="text-yellow-500">☆</span>}
      {Array(emptyStars)
        .fill(null)
        .map((_, index) => (
          <span key={`empty-${index}`} className="text-gray-300">★</span>
        ))}
    </div>
  );
};

export default Review;
