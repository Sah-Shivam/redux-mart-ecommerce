export const API_BASE_URL = 'https://dummyjson.com';

export const STORAGE_KEYS = {
  THEME: 'theme',
  AUTH_USER: 'auth_user',
  AUTH_TOKEN: 'auth_token',
  CART: 'cart_items',
  WISHLIST: 'wishlist_items'
};

export const SORT_OPTIONS = {
  DEFAULT: { value: 'default', label: 'Default Sorting' },
  PRICE_LOW_HIGH: { value: 'price-asc', label: 'Price: Low to High' },
  PRICE_HIGH_LOW: { value: 'price-desc', label: 'Price: High to Low' },
  RATING: { value: 'rating-desc', label: 'Highest Rating' },
  LATEST: { value: 'latest', label: 'Latest Products' }
};

export const ITEMS_PER_PAGE = 8;
