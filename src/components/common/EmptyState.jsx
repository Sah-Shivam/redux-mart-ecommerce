import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const EmptyState = ({
  icon: Icon,
  title = 'No Items Found',
  message = 'Try adjusting your filters or searches to discover products.',
  actionLabel,
  actionLink,
  onActionClick
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 py-16 max-w-md mx-auto">
      {Icon && (
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 mb-6 animate-pulse">
          <Icon className="w-8 h-8" />
        </div>
      )}
      <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
        {message}
      </p>
      
      {actionLabel && (
        <>
          {actionLink ? (
            <Link to={actionLink}>
              <Button variant="primary">{actionLabel}</Button>
            </Link>
          ) : (
            <Button variant="primary" onClick={onActionClick}>
              {actionLabel}
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default React.memo(EmptyState);
