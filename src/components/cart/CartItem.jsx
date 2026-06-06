import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { updateCartQuantity, removeFromCart } from '../../features/cart/cartSlice';
import { formatPrice, getDiscountedPrice } from '../../utils/helpers';
import { HiPlus, HiMinus, HiOutlineTrash } from 'react-icons/hi';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage);

  const handleIncrement = () => {
    dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className="flex gap-4 p-4 sm:p-5 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl transition-all">
      
      {/* Product Image Link */}
      <Link to={`/products/${item.id}`} className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="max-h-full max-w-full object-contain rounded-md"
        />
      </Link>

      {/* Info Block */}
      <div className="flex-1 flex flex-col justify-between py-0.5">
        
        <div className="flex justify-between items-start gap-2">
          {/* Title and Price */}
          <div>
            <Link to={`/products/${item.id}`}>
              <h3 className="font-bold text-sm sm:text-base font-display text-gray-950 dark:text-gray-50 line-clamp-1 hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
            </Link>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-sm font-black text-gray-950 dark:text-gray-50">
                {formatPrice(discountedPrice)}
              </span>
              {item.discountPercentage > 0 && (
                <span className="text-2xs font-semibold text-gray-400 line-through">
                  {formatPrice(item.price)}
                </span>
              )}
            </div>
          </div>
          
          {/* Deletion Button */}
          <button
            onClick={handleRemove}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-550 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
            aria-label="Remove item"
          >
            <HiOutlineTrash className="w-5 h-5" />
          </button>
        </div>

        {/* Quantities Adjustment & Item Total */}
        <div className="flex items-center justify-between mt-3 gap-2">
          
          {/* Quantity Controls */}
          <div className="flex items-center border border-gray-200 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-dark-bg p-0.5 shadow-sm">
            <button
              onClick={handleDecrement}
              className="p-1 rounded-md text-gray-550 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-card active:scale-95 transition-all"
              aria-label="Decrease quantity"
            >
              <HiMinus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3.5 text-xs font-extrabold text-gray-800 dark:text-gray-200 min-w-8 text-center">
              {item.quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="p-1 rounded-md text-gray-550 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-card active:scale-95 transition-all"
              aria-label="Increase quantity"
            >
              <HiPlus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Subtotal of Item */}
          <div className="text-right">
            <span className="text-xs font-semibold text-gray-400 block">Subtotal</span>
            <span className="text-sm sm:text-base font-black text-blue-600 dark:text-blue-400">
              {formatPrice(discountedPrice * item.quantity)}
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default React.memo(CartItem);
