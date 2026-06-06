import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectCartTotalQuantity,
  selectCartSummary
} from '../features/cart/cartSelectors';
import {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart
} from '../features/cart/cartSlice';
import { useCallback } from 'react';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const summary = useSelector(selectCartSummary);

  const addItem = useCallback((product, quantity = 1) => {
    dispatch(addToCart({ product, quantity }));
  }, [dispatch]);

  const removeItem = useCallback((id) => {
    dispatch(removeFromCart(id));
  }, [dispatch]);

  const updateQuantity = useCallback((id, quantity) => {
    dispatch(updateCartQuantity({ id, quantity }));
  }, [dispatch]);

  const clear = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return {
    items,
    totalQuantity,
    summary,
    addItem,
    removeItem,
    updateQuantity,
    clear
  };
};
