import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  fetchAllProducts,
  fetchCategoriesList,
  setCategoryFilter,
  resetFilters
} from '../../features/products/productsSlice';
import {
  selectFilteredProducts,
  selectProductsLoading,
  selectProductsError
} from '../../features/products/productsSelectors';

// Components
import ProductFilters from '../../components/product/ProductFilters';
import ProductGrid from '../../components/product/ProductGrid';
import ProductSearch from '../../components/product/ProductSearch';
import ProductSort from '../../components/product/ProductSort';
import Pagination from '../../components/common/Pagination';
import Button from '../../components/common/Button';

// Icons
import { HiOutlineFilter, HiX, HiOutlineRefresh } from 'react-icons/hi';
import { ITEMS_PER_PAGE } from '../../utils/constants';

const ProductListing = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  // State selectors
  const filteredProducts = useSelector(selectFilteredProducts);
  const isLoading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  // Local component states
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Initial products & categories pull
  useEffect(() => {
    dispatch(fetchAllProducts());
    dispatch(fetchCategoriesList());
  }, [dispatch]);

  // Sync route query param '?category=...' with Redux state filters
  useEffect(() => {
    if (categoryParam) {
      dispatch(setCategoryFilter(categoryParam));
    } else {
      dispatch(setCategoryFilter('all'));
    }
  }, [categoryParam, dispatch]);

  // Reset pagination if filtered products count changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Smooth scroll back to top of product list
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    dispatch(fetchAllProducts());
    dispatch(fetchCategoriesList());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Page Title Header */}
      <div className="mb-8 border-b border-gray-150 dark:border-dark-border/50 pb-5">
        <h1 className="text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
          Our Catalogue
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          Filter through our premium selection of lifestyle and audio essentials.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border p-6 rounded-2xl h-fit sticky top-24 shadow-sm">
          <ProductFilters />
        </aside>

        {/* Content Listing Pane */}
        <div className="flex-1 space-y-6">
          
          {/* Controls bar (Search, Sort, and Mobile filters toggle) */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border p-4 rounded-2xl shadow-sm">
            <div className="w-full sm:max-w-xs">
              <ProductSearch />
            </div>
            
            <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3">
              {/* Mobile Filter Toggle */}
              <Button
                onClick={() => setMobileFiltersOpen(true)}
                variant="secondary"
                className="lg:hidden flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl border border-gray-200"
              >
                <HiOutlineFilter className="w-4.5 h-4.5" /> Filters
              </Button>
              
              <ProductSort />
            </div>
          </div>

          {/* Results Summary */}
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider pl-1">
            Showing {filteredProducts.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)} of{' '}
            {filteredProducts.length} results
          </div>

          {/* Error State */}
          {error ? (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-2xl p-6 text-center space-y-4">
              <p className="text-sm font-semibold text-red-650 dark:text-red-400">{error}</p>
              <Button onClick={handleRetry} variant="outline" size="sm" icon={HiOutlineRefresh}>
                Retry Loading
              </Button>
            </div>
          ) : (
            /* Products Grid */
            <ProductGrid products={paginatedProducts} isLoading={isLoading} skeletonCount={8} />
          )}

          {/* Pagination Controls */}
          {!error && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}

        </div>

      </div>

      {/* Mobile Slide-over Drawer Filters Overlay */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop mask */}
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
          />

          {/* Sheet Drawer container */}
          <div className="relative flex flex-col w-full max-w-xs ml-auto h-full bg-white dark:bg-dark-card border-l border-gray-150 dark:border-dark-border p-6 shadow-2xl animate-slideLeft overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-dark-border/50 pb-4 mb-6">
              <h3 className="text-lg font-bold font-display text-gray-950 dark:text-gray-50">Filters</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close filters"
              >
                <HiX className="w-6 h-6" />
              </button>
            </div>
            
            <ProductFilters />
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductListing;
