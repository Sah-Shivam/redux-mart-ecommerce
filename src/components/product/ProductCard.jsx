import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HiHeart, HiOutlineHeart, HiOutlineShoppingBag, HiStar } from 'react-icons/hi';
import { addToCart } from '../../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist, selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import { formatPrice, getDiscountedPrice } from '../../utils/helpers';
import Button from '../common/Button';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(selectWishlistItems);
  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product, quantity: 1 }));
  };

  return (
    <div className="group relative flex flex-col bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl overflow-hidden hover-card-trigger h-full">
      
      {/* Wishlist Button Overlay */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/95 dark:bg-dark-card/95 hover:bg-white dark:hover:bg-dark-card border border-gray-100 dark:border-dark-border shadow-sm text-gray-500 hover:text-red-550 transition-colors"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        {isWishlisted ? (
          <HiHeart className="w-5 h-5 text-red-500 fill-red-500 animate-scaleUp" />
        ) : (
          <HiOutlineHeart className="w-5 h-5" />
        )}
      </button>

      {/* Product Image Link */}
      <Link to={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.thumbnail || (product.images && product.images[0])}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        {product.discountPercentage > 0 && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-red-550 text-white rounded-md z-10">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}
      </Link>

      {/* Info Block */}
      <div className="flex-grow p-4 sm:p-5 flex flex-col justify-between">
        
        <div className="space-y-1">
          {/* Brand & Category */}
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-400">
            <span>{product.brand || 'Generic'}</span>
            <span>{product.category}</span>
          </div>
          
          {/* Title */}
          <Link to={`/products/${product.id}`} className="block">
            <h3 className="font-bold text-sm sm:text-base font-display text-gray-950 dark:text-gray-50 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {product.title}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex text-amber-400">
              <HiStar className="w-4 h-4 fill-current" />
            </div>
            <span className="text-xs font-bold text-gray-650 dark:text-gray-350">
              {product.rating?.toFixed(1) || '0.0'}
            </span>
          </div>
        </div>

        {/* Action and Pricing */}
        <div className="flex items-center justify-between mt-4 gap-2 border-t border-gray-100 dark:border-dark-border/50 pt-3">
          
          {/* Price */}
          <div className="flex flex-col">
            {product.discountPercentage > 0 ? (
              <>
                <span className="text-sm font-black text-gray-950 dark:text-gray-50">
                  {formatPrice(discountedPrice)}
                </span>
                <span className="text-2xs font-semibold text-gray-400 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-sm font-black text-gray-950 dark:text-gray-50">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Add To Cart */}
          <Button
            onClick={handleAddToCart}
            variant="secondary"
            size="sm"
            className="rounded-full !p-2 bg-gray-100 hover:bg-blue-600 hover:text-white dark:bg-gray-800 dark:hover:bg-blue-500 transition-all"
            aria-label="Add to cart"
          >
            <HiOutlineShoppingBag className="w-4 h-4" />
          </Button>

        </div>

      </div>

    </div>
  );
};

export default React.memo(ProductCard);
