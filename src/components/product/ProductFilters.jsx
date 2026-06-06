import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCategoryFilter,
  setPriceRangeFilter,
  setMinRatingFilter,
  resetFilters
} from '../../features/products/productsSlice';
import {
  selectCategoriesList,
  selectProductFilters,
  selectCategoriesLoading
} from '../../features/products/productsSelectors';
import { HiStar, HiOutlineTrash } from 'react-icons/hi';
import Button from '../common/Button';

const ProductFilters = () => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategoriesList);
  const filters = useSelector(selectProductFilters);
  const isCategoriesLoading = useSelector(selectCategoriesLoading);

  const handleCategoryChange = (slug) => {
    dispatch(setCategoryFilter(slug));
  };

  const handlePriceChange = (e) => {
    const value = Number(e.target.value);
    dispatch(setPriceRangeFilter([0, value]));
  };

  const handleRatingChange = (rating) => {
    // If clicking same rating, reset to 0
    dispatch(setMinRatingFilter(filters.minRating === rating ? 0 : rating));
  };

  const handleClear = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Filters
        </h3>
        <button
          onClick={handleClear}
          className="text-xs font-bold text-red-550 dark:text-red-400 hover:underline flex items-center gap-1"
        >
          <HiOutlineTrash className="w-4.5 h-4.5" /> Clear All
        </button>
      </div>

      {/* Categories Filter */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Category
        </h4>
        {isCategoriesLoading ? (
          <div className="space-y-2">
            <div className="h-4 bg-gray-250 dark:bg-gray-800 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-gray-250 dark:bg-gray-800 rounded animate-pulse w-1/2" />
            <div className="h-4 bg-gray-250 dark:bg-gray-800 rounded animate-pulse w-2/3" />
          </div>
        ) : (
          <div className="flex flex-wrap lg:flex-col gap-2">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`
                px-3 py-1.5 rounded-lg text-left text-xs font-semibold uppercase tracking-wider border transition-all duration-200
                ${filters.category === 'all'
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-650 dark:bg-dark-card dark:border-dark-border dark:text-gray-300 dark:hover:bg-gray-800'
                }
              `}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`
                  px-3 py-1.5 rounded-lg text-left text-xs font-semibold uppercase tracking-wider border transition-all duration-200
                  ${filters.category === cat.slug
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-650 dark:bg-dark-card dark:border-dark-border dark:text-gray-300 dark:hover:bg-gray-800'
                  }
                `}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <hr className="border-gray-150 dark:border-dark-border" />

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-gray-400">
          <span>Max Price</span>
          <span className="text-gray-800 dark:text-gray-200 font-extrabold text-sm">
            ${filters.priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="2000"
          step="50"
          value={filters.priceRange[1]}
          onChange={handlePriceChange}
          className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
        />
        <div className="flex justify-between text-2xs font-semibold text-gray-400">
          <span>$0</span>
          <span>$2000</span>
        </div>
      </div>

      <hr className="border-gray-150 dark:border-dark-border" />

      {/* Ratings Filter */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Customer Rating
        </h4>
        <div className="flex lg:flex-col gap-2">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingChange(rating)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 border rounded-lg transition-all duration-200 text-xs font-semibold
                ${filters.minRating === rating
                  ? 'bg-amber-500 border-amber-500 text-white shadow-sm shadow-amber-500/10'
                  : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600 dark:bg-dark-card dark:border-dark-border dark:text-gray-300 dark:hover:bg-gray-800'
                }
              `}
            >
              <div className="flex text-amber-400">
                {Array.from({ length: rating }).map((_, i) => (
                  <HiStar key={i} className={`w-3.5 h-3.5 ${filters.minRating === rating ? 'text-white fill-white' : 'text-amber-400 fill-amber-400'}`} />
                ))}
                {Array.from({ length: 5 - rating }).map((_, i) => (
                  <HiStar key={i} className="w-3.5 h-3.5 text-gray-300 dark:text-gray-700" />
                ))}
              </div>
              <span>&amp; Up</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default React.memo(ProductFilters);
