import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className = '' }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => setError(true);

  return (
    <div className={`${className} relative`}>
      {loading && !error && <div className="loader" aria-label="Loading image"></div>}
      {error ? (
        <div className="text-red-500" role="alert">Failed to load image</div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-auto ${loading ? 'hidden' : ''}`}
        />
      )}
    </div>
  );
};

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string
};

export default Image;
