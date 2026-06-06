import axiosInstance from '../../services/axiosInstance';
import { ENDPOINTS } from '../../services/endpoints';
import mockProducts from '../../mock/products/products.json';
import mockCategories from '../../mock/products/categories.json';

const ID_OFFSET = 10000;

const categoryMapping = {
  apparel: ['mens-shirts', 'womens-dresses', 'mens-shoes', 'womens-shoes', 'tops'],
  accessories: ['mens-watches', 'womens-watches', 'womens-bags', 'sunglasses', 'womens-jewellery'],
  electronics: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'],
  furniture: ['furniture'],
  'home-living': ['home-decoration', 'kitchen-accessories']
};

// Helper to return mock products with safe, non-overlapping IDs
const getOffsetMockProducts = () => {
  return mockProducts.map(p => ({
    ...p,
    id: p.id + ID_OFFSET
  }));
};

export const productsAPI = {
  getProducts: async (params = {}) => {
    try {
      const { limit = 100, skip = 0 } = params;
      const response = await axiosInstance.get(ENDPOINTS.PRODUCTS, {
        params: { limit, skip }
      });
      const data = response.data;
      if (data && data.products) {
        // Merge API products and mock products safely
        data.products = [...data.products, ...getOffsetMockProducts()];
      }
      return data;
    } catch (error) {
      console.warn('API error in getProducts, falling back to mock data:', error);
      return {
        products: getOffsetMockProducts(),
        total: mockProducts.length,
        skip: 0,
        limit: 100
      };
    }
  },

  getCategories: async () => {
    try {
      const response = await axiosInstance.get(ENDPOINTS.CATEGORIES);
      const apiCats = response.data.map(cat => {
        if (typeof cat === 'string') {
          return { slug: cat, name: cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ') };
        }
        return { slug: cat.slug, name: cat.name };
      });
      
      const customSlugs = mockCategories.map(c => c.slug);
      const filteredApiCats = apiCats.filter(cat => !customSlugs.includes(cat.slug));
      
      const mergedList = [...mockCategories, ...filteredApiCats];
      return mergedList.slice(0, Math.max(0, mergedList.length - 14));
    } catch (error) {
      console.warn('API error in getCategories, falling back to mock data:', error);
      return mockCategories;
    }
  },

  searchProducts: async (query) => {
    try {
      const response = await axiosInstance.get(`${ENDPOINTS.SEARCH}?q=${query}`);
      const data = response.data;
      if (data && data.products) {
        const filteredMock = getOffsetMockProducts().filter(p =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        );
        data.products = [...data.products, ...filteredMock];
      }
      return data;
    } catch (error) {
      console.warn('API error in searchProducts, falling back to mock filter:', error);
      const filtered = getOffsetMockProducts().filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );
      return {
        products: filtered,
        total: filtered.length,
        skip: 0,
        limit: 100
      };
    }
  },

  getProductsByCategory: async (categoryName) => {
    try {
      const lCat = categoryName.toLowerCase();
      
      // If broad category requested, fetch and merge its child subcategories
      if (categoryMapping[lCat]) {
        const subcategories = categoryMapping[lCat];
        const requests = subcategories.map(subcat => 
          axiosInstance.get(ENDPOINTS.CATEGORY(subcat)).catch(() => ({ data: { products: [] } }))
        );
        const responses = await Promise.all(requests);
        const allProducts = responses.flatMap(res => res.data.products || []);
        
        const matchingMock = getOffsetMockProducts().filter(p => 
          subcategories.includes(p.category.toLowerCase()) || p.category.toLowerCase() === lCat
        );
        
        return {
          products: [...allProducts, ...matchingMock],
          total: allProducts.length + matchingMock.length,
          skip: 0,
          limit: 100
        };
      }
      
      // If granular subcategory requested (e.g. 'smartphones'), fetch directly
      const response = await axiosInstance.get(ENDPOINTS.CATEGORY(categoryName));
      const data = response.data;
      if (data && data.products) {
        const matchingMock = getOffsetMockProducts().filter(p => p.category.toLowerCase() === lCat);
        data.products = [...data.products, ...matchingMock];
      }
      return data;
    } catch (error) {
      console.warn('API error in getProductsByCategory, falling back to mock filter:', error);
      const filtered = getOffsetMockProducts().filter(p => {
        const pCat = p.category.toLowerCase();
        const fCat = categoryName.toLowerCase();
        if (categoryMapping[fCat]) {
          return categoryMapping[fCat].includes(pCat);
        }
        return pCat === fCat;
      });
      return {
        products: filtered,
        total: filtered.length,
        skip: 0,
        limit: 100
      };
    }
  },

  getProductDetails: async (id) => {
    try {
      const numId = Number(id);
      // Resolve offset IDs directly to local mock dataset
      if (numId > ID_OFFSET) {
        const originalId = numId - ID_OFFSET;
        const product = mockProducts.find(p => p.id === originalId);
        if (product) return { ...product, id: numId };
      }
      
      const response = await axiosInstance.get(ENDPOINTS.PRODUCT(id));
      return response.data;
    } catch (error) {
      console.warn(`API error in getProductDetails for ID ${id}, falling back to mock search:`, error);
      const numId = Number(id);
      const lookupId = numId > ID_OFFSET ? numId - ID_OFFSET : numId;
      const product = mockProducts.find(p => p.id === lookupId);
      if (product) return { ...product, id: lookupId + ID_OFFSET };
      throw error;
    }
  }
};
