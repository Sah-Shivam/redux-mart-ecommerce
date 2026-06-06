import React from 'react';
import CategoryCard from './CategoryCard';
import Skeleton from '../common/Skeleton';

const CategoryList = ({ categories = [], isLoading = false, limit }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {Array.from({ length: limit || 5 }).map((_, index) => (
          <div key={index} className="h-48 sm:h-56 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  const renderedCategories = limit ? categories.slice(0, limit) : categories;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
      {renderedCategories.map((category) => (
        <CategoryCard key={category.slug} category={category} />
      ))}
    </div>
  );
};

export default React.memo(CategoryList);
