import { createSelector } from '@reduxjs/toolkit';
import { getDiscountedPrice } from '../../utils/helpers';
import { selectProductsList } from '../products/productsSelectors';

export const selectCartItems = (state) => state.cart.items;

// Selector to merge ID-only cart records with fetched product details from the products state
export const selectCartResolvedItems = createSelector(
  [selectCartItems, selectProductsList],
  (items, products) => {
    return items.map(item => {
      const details = products.find(p => p.id === item.id);
      return {
        ...item,
        title: details?.title || 'Loading...',
        price: details?.price || 0,
        discountPercentage: details?.discountPercentage || 0,
        thumbnail: details?.thumbnail || '',
        stock: details?.stock || 0,
        brand: details?.brand || ''
      };
    });
  }
);

export const selectCartTotalQuantity = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

// Raw subtotal based on original price
export const selectCartSubtotal = createSelector(
  [selectCartResolvedItems],
  (items) => items.reduce((total, item) => total + (item.price * item.quantity), 0)
);

// Discounted total based on discount percentage
export const selectCartDiscountedSubtotal = createSelector(
  [selectCartResolvedItems],
  (items) => items.reduce((total, item) => {
    const discounted = getDiscountedPrice(item.price, item.discountPercentage);
    return total + (discounted * item.quantity);
  }, 0)
);

export const selectCartSummary = createSelector(
  [selectCartSubtotal, selectCartDiscountedSubtotal],
  (subtotal, discountedSubtotal) => {
    const discountAmount = subtotal - discountedSubtotal;
    // Shipping is free over $100, otherwise $9.99
    const shipping = discountedSubtotal > 100 || discountedSubtotal === 0 ? 0 : 9.99;
    // Estimated tax of 8%
    const tax = discountedSubtotal * 0.08;
    const total = discountedSubtotal + shipping + tax;

    return {
      subtotal,
      discountAmount,
      shipping,
      tax,
      total
    };
  }
);
