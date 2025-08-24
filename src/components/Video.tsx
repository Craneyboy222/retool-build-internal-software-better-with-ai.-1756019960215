import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className = '' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className={`${className} relative`}>
      <video
        ref={videoRef}
        src={src}
        controls={controls}
        className="w-full h-auto"
        aria-label="Video player"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  className: PropTypes.string
};

export default Video;
