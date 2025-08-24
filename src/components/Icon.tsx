import React from 'react';

interface IconProps {
  name: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, size = 24 }) => (
  <svg
    className="icon"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <use xlinkHref={`#icon-${name}`} />
  </svg>
);

export default Icon;
