import React from 'react';

const Loader = ({ fullPage = false, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4'
  };

  const spinner = (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Glow Ring */}
      <div
        className={`
          animate-spin rounded-full border-solid border-t-blue-600 border-r-transparent border-b-transparent border-l-transparent
          ${sizeClasses[size]}
        `}
      />
      {/* Semi-transparent track */}
      <div
        className={`
          absolute rounded-full border-solid border-gray-200 dark:border-gray-800
          ${sizeClasses[size]}
          -z-10
        `}
      />
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50/70 dark:bg-dark-bg/70 backdrop-blur-md">
        <div className="flex flex-col items-center gap-3">
          {spinner}
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wider uppercase animate-pulse">
            Loading...
          </span>
        </div>
      </div>
    );
  }

  return spinner;
};

export default React.memo(Loader);
