import React, { useState, useEffect } from 'react';

const ProductImageGallery = ({ images = [] }) => {
  const [activeImage, setActiveImage] = useState('');

  // Reset active image if product images list changes
  useEffect(() => {
    if (images.length > 0) {
      setActiveImage(images[0]);
    }
  }, [images]);

  if (images.length === 0) {
    return (
      <div className="aspect-square w-full rounded-2xl bg-gray-100 dark:bg-dark-card border border-gray-150 dark:border-dark-border flex items-center justify-center text-gray-400">
        No Images Available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      
      {/* Main Image Frame */}
      <div className="aspect-square w-full rounded-2xl bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border overflow-hidden flex items-center justify-center p-4 shadow-sm">
        <img
          src={activeImage}
          alt="Active product view"
          className="max-h-full max-w-full object-contain rounded-lg transition-all duration-300"
        />
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(img)}
              className={`
                aspect-square rounded-xl bg-white dark:bg-dark-card border overflow-hidden flex items-center justify-center p-1.5 transition-all
                ${activeImage === img
                  ? 'border-blue-600 ring-2 ring-blue-500/10'
                  : 'border-gray-200 dark:border-dark-border hover:border-gray-300'
                }
              `}
            >
              <img
                src={img}
                alt={`Product thumbnail ${idx + 1}`}
                className="max-h-full max-w-full object-contain rounded-md"
              />
            </button>
          ))}
        </div>
      )}

    </div>
  );
};

export default React.memo(ProductImageGallery);
