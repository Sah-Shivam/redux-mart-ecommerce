import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from './productsAPI';

// Async Thunks
export const fetchAllProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await productsAPI.getProducts({ limit: 100 });
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch products');
    }
  }
);

export const fetchCategoriesList = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await productsAPI.getCategories();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch categories');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await productsAPI.getProductDetails(id);
    } catch (error) {
      return rejectWithValue(error.message || `Failed to fetch product with id: ${id}`);
    }
  }
);

export const searchProducts = createAsyncThunk(
  'products/search',
  async (query, { rejectWithValue }) => {
    try {
      return await productsAPI.searchProducts(query);
    } catch (error) {
      return rejectWithValue(error.message || 'Search failed');
    }
  }
);

export const fetchProductsByCategoryName = createAsyncThunk(
  'products/fetchByCategory',
  async (categoryName, { rejectWithValue }) => {
    try {
      return await productsAPI.getProductsByCategory(categoryName);
    } catch (error) {
      return rejectWithValue(error.message || `Failed to fetch products for category: ${categoryName}`);
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  selectedProduct: null,
  
  // Loading states
  productsLoading: false,
  categoriesLoading: false,
  detailsLoading: false,
  
  // Error states
  productsError: null,
  categoriesError: null,
  detailsError: null,
  
  // Frontend filter configurations
  filters: {
    search: '',
    category: 'all',
    priceRange: [0, 2000],
    minRating: 0,
    sortBy: 'default'
  }
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchFilter: (state, action) => {
      state.filters.search = action.payload;
    },
    setCategoryFilter: (state, action) => {
      state.filters.category = action.payload;
    },
    setPriceRangeFilter: (state, action) => {
      state.filters.priceRange = action.payload;
    },
    setMinRatingFilter: (state, action) => {
      state.filters.minRating = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.filters = {
        search: '',
        category: 'all',
        priceRange: [0, 2000],
        minRating: 0,
        sortBy: 'default'
      };
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailsError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Products
      .addCase(fetchAllProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.items = action.payload.products;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      })

      // Fetch Categories
      .addCase(fetchCategoriesList.pending, (state) => {
        state.categoriesLoading = true;
        state.categoriesError = null;
      })
      .addCase(fetchCategoriesList.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        // Handle format variants (array of strings vs array of objects)
        state.categories = action.payload.map(cat => {
          if (typeof cat === 'string') {
            return { slug: cat, name: cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ') };
          }
          return { slug: cat.slug, name: cat.name };
        });
      })
      .addCase(fetchCategoriesList.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.categoriesError = action.payload;
      })

      // Fetch Product Details
      .addCase(fetchProductById.pending, (state) => {
        state.detailsLoading = true;
        state.detailsError = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailsLoading = false;
        state.detailsError = action.payload;
      })

      // Search Products (updates main items array)
      .addCase(searchProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.items = action.payload.products;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      })

      // Fetch by Category
      .addCase(fetchProductsByCategoryName.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(fetchProductsByCategoryName.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.items = action.payload.products;
      })
      .addCase(fetchProductsByCategoryName.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      });
  }
});

export const {
  setSearchFilter,
  setCategoryFilter,
  setPriceRangeFilter,
  setMinRatingFilter,
  setSortBy,
  resetFilters,
  clearSelectedProduct
} = productsSlice.actions;

export default productsSlice.reducer;
