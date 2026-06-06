import { createSelector } from '@reduxjs/toolkit';

export const selectProductsList = (state) => state.products.items;
export const selectCategoriesList = (state) => state.products.categories;
export const selectSelectedProduct = (state) => state.products.selectedProduct;
export const selectProductsLoading = (state) => state.products.productsLoading;
export const selectCategoriesLoading = (state) => state.products.categoriesLoading;
export const selectDetailsLoading = (state) => state.products.detailsLoading;
export const selectProductsError = (state) => state.products.productsError;
export const selectDetailsError = (state) => state.products.detailsError;
export const selectProductFilters = (state) => state.products.filters;

const categoryGroups = {
  apparel: ['mens-shirts', 'womens-dresses', 'tops', 'mens-shoes', 'womens-shoes', 'apparel'],
  accessories: ['mens-watches', 'womens-watches', 'womens-bags', 'sunglasses', 'womens-jewellery', 'accessories'],
  electronics: ['laptops', 'smartphones', 'tablets', 'mobile-accessories', 'electronics'],
  furniture: ['furniture'],
  'home-living': ['home-decoration', 'kitchen-accessories', 'home-living']
};

// Memoized selector for filtering and sorting products client-side
export const selectFilteredProducts = createSelector(
  [selectProductsList, selectProductFilters],
  (products, filters) => {
    let result = [...products];

    // 1. Search Filter
    if (filters.search.trim()) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.brand?.toLowerCase().includes(searchLower)
      );
    }

    // 2. Category Filter (handled both by API and client-side as safety fallback)
    if (filters.category && filters.category !== 'all') {
      const fCat = filters.category.toLowerCase();
      result = result.filter((product) => {
        const pCat = product.category.toLowerCase();
        if (categoryGroups[fCat]) {
          return categoryGroups[fCat].includes(pCat);
        }
        return pCat === fCat;
      });
    }

    // 3. Price Filter
    const [minPrice, maxPrice] = filters.priceRange;
    result = result.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    );

    // 4. Rating Filter
    if (filters.minRating > 0) {
      result = result.filter((product) => product.rating >= filters.minRating);
    }

    // 5. Sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'latest':
        // DummyJSON products don't have dates, sort by reverse id as a mock for latest
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        // Default sorting: no modification
        break;
    }

    return result;
  }
);
