import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSortBy } from '../../features/products/productsSlice';
import { selectProductFilters } from '../../features/products/productsSelectors';
import { SORT_OPTIONS } from '../../utils/constants';

const ProductSort = () => {
  const dispatch = useDispatch();
  const filters = useSelector(selectProductFilters);

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value));
  };

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="sort-select"
        className="shrink-0 text-xs font-bold text-gray-400 uppercase tracking-wider"
      >
        Sort By:
      </label>
      <select
        id="sort-select"
        value={filters.sortBy}
        onChange={handleSortChange}
        className="
          bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border
          text-xs font-bold text-gray-700 dark:text-gray-200 rounded-xl px-3 py-2.5
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          transition-all cursor-pointer shadow-sm
        "
      >
        {Object.values(SORT_OPTIONS).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default React.memo(ProductSort);
