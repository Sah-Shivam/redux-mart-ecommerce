import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchFilter } from '../../features/products/productsSlice';
import { selectProductFilters } from '../../features/products/productsSelectors';
import { useDebounce } from '../../hooks/useDebounce';
import { HiOutlineSearch } from 'react-icons/hi';

const ProductSearch = () => {
  const dispatch = useDispatch();
  const filters = useSelector(selectProductFilters);
  const [query, setQuery] = useState(filters.search);
  
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    dispatch(setSearchFilter(debouncedQuery));
  }, [debouncedQuery, dispatch]);

  // Sync state if filters.search changes from outside (e.g. from navbar header search or clear action)
  useEffect(() => {
    setQuery(filters.search);
  }, [filters.search]);

  return (
    <div className="relative w-full shadow-sm rounded-xl">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
        <HiOutlineSearch className="h-5 w-5" />
      </div>
      <input
        type="text"
        placeholder="Filter by title, description, brand..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="
          block w-full rounded-xl border border-gray-200 dark:border-dark-border
          pl-11 pr-4 py-3 bg-white dark:bg-dark-card text-sm text-gray-900 dark:text-gray-100
          placeholder-gray-450 dark:placeholder-gray-550
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          transition-all
        "
      />
    </div>
  );
};

export default React.memo(ProductSearch);
