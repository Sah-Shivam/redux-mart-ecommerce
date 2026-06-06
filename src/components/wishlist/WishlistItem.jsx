import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { addToCart } from '../../features/cart/cartSlice';
import { formatPrice, getDiscountedPrice } from '../../utils/helpers';
import { HiStar, HiOutlineTrash, HiOutlineShoppingBag } from 'react-icons/hi';
import Button from '../common/Button';

const WishlistItem = ({ item }) => {
  const dispatch = useDispatch();
  const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage);

  const handleRemove = () => {
    dispatch(removeFromWishlist(item.id));
  };

  const handleMoveToCart = () => {
    dispatch(addToCart({ product: item, quantity: 1 }));
    dispatch(removeFromWishlist(item.id));
  };

  return (
    <div className="flex gap-4 p-4 sm:p-5 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl transition-all hover:shadow-sm">
      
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
          {/* Title, rating, prices */}
          <div>
            <Link to={`/products/${item.id}`}>
              <h3 className="font-bold text-sm sm:text-base font-display text-gray-950 dark:text-gray-50 line-clamp-1 hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
            </Link>
            
            {/* Rating */}
            <div className="flex items-center gap-1 mt-1 text-xs text-amber-500">
              <HiStar className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-gray-600 dark:text-gray-400">{item.rating?.toFixed(1)}</span>
            </div>

            <div className="flex items-center gap-2 mt-2">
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

        {/* Move to Cart Trigger */}
        <div className="flex items-center justify-end mt-3">
          <Button
            onClick={handleMoveToCart}
            variant="primary"
            size="sm"
            icon={HiOutlineShoppingBag}
          >
            Move to Cart
          </Button>
        </div>

      </div>

    </div>
  );
};

export default React.memo(WishlistItem);
