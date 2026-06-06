import React from 'react';
import { HiOutlineEmojiSad } from 'react-icons/hi';
import EmptyState from '../../components/common/EmptyState';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-dark-bg px-4 transition-colors">
      <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 sm:p-12 shadow-sm max-w-lg w-full">
        <EmptyState
          icon={HiOutlineEmojiSad}
          title="404 - Page Not Found"
          message="Oops! The page you are looking for doesn't exist, has been removed, or is temporarily unavailable."
          actionLabel="Back to Homepage"
          actionLink="/"
        />
      </div>
    </div>
  );
};

export default NotFound;
