import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of product IDs (number or string)
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      // Extract ID in case a full product object is passed
      const id = typeof action.payload === 'object' ? action.payload.id : action.payload;
      if (id && !state.items.includes(id)) {
        state.items.push(id);
      }
    },
    removeFromWishlist: (state, action) => {
      const id = typeof action.payload === 'object' ? action.payload.id : action.payload;
      state.items = state.items.filter(itemId => itemId !== id);
    }
  }
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;

// Selector inside the slice file since it's simple
export const selectWishlistItems = (state) => state.wishlist.items;

export default wishlistSlice.reducer;
