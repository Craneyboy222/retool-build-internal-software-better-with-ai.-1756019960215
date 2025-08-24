import React from 'react';

interface GalleryProps {
  images: string[];
}

export const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="w-full h-32">
          <img src={image} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
};
