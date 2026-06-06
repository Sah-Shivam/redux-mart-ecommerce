import React from 'react';

const Skeleton = ({ type = 'text', count = 1, className = '' }) => {
  const shimmerClass = 'animate-pulse bg-gray-200 dark:bg-gray-800 rounded';

  const renderSkeletonElement = (index) => {
    switch (type) {
      case 'card':
        return (
          <div key={index} className="flex flex-col gap-3 w-full bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-xl p-4">
            <div className={`aspect-square w-full rounded-lg ${shimmerClass}`} />
            <div className={`h-4 w-1/3 ${shimmerClass}`} />
            <div className={`h-5 w-3/4 ${shimmerClass}`} />
            <div className={`h-4 w-1/2 ${shimmerClass}`} />
            <div className="flex justify-between items-center mt-2">
              <div className={`h-6 w-1/4 ${shimmerClass}`} />
              <div className={`h-8 w-1/3 rounded-lg ${shimmerClass}`} />
            </div>
          </div>
        );
      case 'details':
        return (
          <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-7xl mx-auto p-4 animate-pulse">
            {/* Gallery Skeleton */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square w-full bg-gray-200 dark:bg-gray-800 rounded-xl" />
              <div className="grid grid-cols-4 gap-2">
                <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg" />
                <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg" />
                <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg" />
                <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg" />
              </div>
            </div>
            {/* Info Skeleton */}
            <div className="flex flex-col gap-4 py-4">
              <div className="h-4 w-1/4 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-6 w-1/6 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-8 w-1/3 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-24 w-full bg-gray-200 dark:bg-gray-800 rounded" />
              <hr className="border-gray-100 dark:border-dark-border" />
              <div className="flex gap-4">
                <div className="h-12 w-28 bg-gray-200 dark:bg-gray-800 rounded-lg" />
                <div className="h-12 flex-1 bg-gray-200 dark:bg-gray-800 rounded-lg" />
              </div>
            </div>
          </div>
        );
      case 'list':
        return (
          <div key={index} className="flex gap-4 items-center w-full p-4 border border-gray-100 dark:border-dark-border rounded-xl">
            <div className={`w-20 h-20 rounded-lg ${shimmerClass}`} />
            <div className="flex-1 flex flex-col gap-2">
              <div className={`h-4 w-1/2 ${shimmerClass}`} />
              <div className={`h-3 w-1/3 ${shimmerClass}`} />
            </div>
            <div className={`w-12 h-6 ${shimmerClass}`} />
          </div>
        );
      case 'text':
      default:
        return <div key={index} className={`h-4 bg-gray-200 dark:bg-gray-800 rounded ${className}`} />;
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, idx) => renderSkeletonElement(idx))}
    </>
  );
};

export default React.memo(Skeleton);
