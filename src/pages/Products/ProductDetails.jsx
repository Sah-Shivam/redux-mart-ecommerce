import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductById,
  fetchAllProducts,
  clearSelectedProduct
} from '../../features/products/productsSlice';
import {
  selectSelectedProduct,
  selectDetailsLoading,
  selectDetailsError,
  selectProductsList
} from '../../features/products/productsSelectors';
import { addToCart } from '../../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist, selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import { formatPrice, getDiscountedPrice, renderStars } from '../../utils/helpers';

// Components
import ProductImageGallery from '../../components/product/ProductImageGallery';
import ProductCard from '../../components/product/ProductCard';
import Skeleton from '../../components/common/Skeleton';
import Button from '../../components/common/Button';

// Icons
import { HiStar, HiHeart, HiOutlineHeart, HiOutlineShoppingBag, HiArrowLeft, HiPlus, HiMinus } from 'react-icons/hi';
import fallbackReviews from '../../mock/reviews/reviews.json';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const product = useSelector(selectSelectedProduct);
  const isLoading = useSelector(selectDetailsLoading);
  const error = useSelector(selectDetailsError);
  const allProducts = useSelector(selectProductsList);

  const wishlistItems = useSelector(selectWishlistItems);
  const isWishlisted = wishlistItems.some(item => item.id === product?.id);

  const [quantity, setQuantity] = useState(1);

  // Fetch product data on mount or ID change
  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchAllProducts()); // Ensure all products are loaded for related items matching
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch]);

  // Reset quantity if product changes
  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Skeleton type="details" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-2xl p-8 max-w-md mx-auto space-y-4">
          <p className="text-sm font-bold text-red-650 dark:text-red-400">{error || 'Product not found'}</p>
          <Button onClick={() => navigate('/products')} variant="outline" size="sm" icon={HiArrowLeft}>
            Back to Catalog
          </Button>
        </div>
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);

  // Compute related products matching current category (excluding current product)
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleQtyIncrement = () => {
    const maxStock = product.stock || 99;
    if (quantity < maxStock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleQtyDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  // Extract reviews if available or use fallback
  const reviewsList = product.reviews && product.reviews.length > 0 ? product.reviews : fallbackReviews;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      
      {/* Back navigation link */}
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-blue-600 transition-colors"
        >
          <HiArrowLeft className="w-4.5 h-4.5" /> Back to Products
        </Link>
      </div>

      {/* Main product presentation grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Gallery section */}
        <div>
          <ProductImageGallery images={product.images || [product.thumbnail]} />
        </div>

        {/* Info panel */}
        <div className="flex flex-col justify-between py-2 space-y-6">
          
          <div className="space-y-4">
            
            {/* Brand & Category badges */}
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-black uppercase tracking-wider bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-full">
                {product.category}
              </span>
              {product.brand && (
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 border border-gray-200 dark:border-dark-border px-3 py-1 rounded-full">
                  {product.brand}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-gray-950 dark:text-gray-50 leading-tight">
              {product.title}
            </h1>

            {/* Ratings stars */}
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {renderStars(product.rating || 0).map((starType, i) => (
                  <HiStar
                    key={i}
                    className={`w-5 h-5 ${starType === 'full' || starType === 'half' ? 'fill-current' : 'text-gray-300 dark:text-gray-700'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-650 dark:text-gray-350">
                {product.rating?.toFixed(1) || '0.0'} / 5.0 ({reviewsList.length} reviews)
              </span>
            </div>

            {/* Prices */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-gray-50">
                {formatPrice(discountedPrice)}
              </span>
              {product.discountPercentage > 0 && (
                <>
                  <span className="text-base font-semibold text-gray-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider bg-red-550 text-white px-2.5 py-1 rounded-md">
                    {Math.round(product.discountPercentage)}% Off
                  </span>
                </>
              )}
            </div>

            <hr className="border-gray-150 dark:border-dark-border/50" />

            {/* Descriptions */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Description
              </h3>
              <p className="text-sm text-gray-650 dark:text-gray-350 leading-relaxed font-medium">
                {product.description}
              </p>
            </div>
            
            {/* Inventory details */}
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-gray-400">Availability:</span>
              {product.stock > 0 ? (
                <span className="text-emerald-600 dark:text-emerald-450 font-extrabold uppercase">
                  In Stock ({product.stock} units left)
                </span>
              ) : (
                <span className="text-red-550 font-extrabold uppercase">
                  Out of Stock
                </span>
              )}
            </div>

          </div>

          <hr className="border-gray-150 dark:border-dark-border/50" />

          {/* Add to Cart Actions Block */}
          <div className="space-y-4 pt-2">
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              
              {/* Quantity Counter */}
              <div className="flex items-center border border-gray-200 dark:border-dark-border rounded-xl bg-gray-50 dark:bg-dark-bg p-1 shadow-sm shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                <span className="sm:hidden text-xs font-bold text-gray-400 px-3 uppercase tracking-wider">Qty:</span>
                <div className="flex items-center">
                  <button
                    onClick={handleQtyDecrement}
                    className="p-2 rounded-lg text-gray-550 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-card transition-all"
                    aria-label="Decrease quantity"
                  >
                    <HiMinus className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-black text-gray-800 dark:text-gray-200 min-w-10 text-center select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={handleQtyIncrement}
                    className="p-2 rounded-lg text-gray-550 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-card transition-all"
                    aria-label="Increase quantity"
                  >
                    <HiPlus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                variant="primary"
                size="lg"
                fullWidth
                icon={HiOutlineShoppingBag}
                className="shadow-lg shadow-blue-500/10"
              >
                Add To Shopping Bag
              </Button>

            </div>

            {/* Quick Wishlist toggles */}
            <Button
              onClick={handleWishlistToggle}
              variant="outline"
              fullWidth
              size="md"
              icon={isWishlisted ? HiHeart : HiOutlineHeart}
              className={`
                !justify-center hover:bg-gray-50
                ${isWishlisted ? 'text-red-500 hover:text-red-600 border-red-200' : 'text-gray-700'}
              `}
            >
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>

          </div>

        </div>

      </div>

      {/* Review Logs Section */}
      <section className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50 border-b border-gray-100 dark:border-dark-border/50 pb-4">
          Customer Reviews
        </h2>
        
        {reviewsList.length === 0 ? (
          <p className="text-sm text-gray-400 font-medium py-2">No reviews have been written for this product yet.</p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-dark-border/50">
            {reviewsList.map((rev, idx) => (
              <div key={idx} className="py-5 first:pt-0 last:pb-0 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <HiStar key={i} className="w-4 h-4 fill-current" />
                    ))}
                    {Array.from({ length: 5 - rev.rating }).map((_, i) => (
                      <HiStar key={i} className="w-4 h-4 text-gray-250 dark:text-gray-750" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold text-gray-400">
                    {new Date(rev.date).toLocaleDateString()}
                  </span>
                </div>
                
                <h4 className="text-sm font-extrabold text-gray-800 dark:text-gray-250">
                  {rev.reviewerName}
                </h4>
                
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50 pl-1">
            Related Masterpieces
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetails;
