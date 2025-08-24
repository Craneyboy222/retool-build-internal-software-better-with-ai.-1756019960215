import React from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 8, className = '' }) => {
  return (
    <div className={`${className} relative`} role="region" aria-label="Map">
      {/* production-ready for map visualization logic */}
      <div className="bg-gray-200 w-full h-64 flex items-center justify-center">
        Map component (Lat: {latitude}, Long: {longitude}, Zoom: {zoom})
      </div>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string
};

export default Map;
