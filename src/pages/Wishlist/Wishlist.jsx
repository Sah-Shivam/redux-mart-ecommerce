import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import { productsAPI } from '../../features/products/productsAPI';
import { HiOutlineHeart } from 'react-icons/hi';

// Components
import WishlistItem from '../../components/wishlist/WishlistItem';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';

const Wishlist = () => {
  const wishlistIds = useSelector(selectWishlistItems);
  const [resolvedItems, setResolvedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWishlistDetails = async () => {
      if (wishlistIds.length === 0) {
        setResolvedItems([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        // Fetch details for all IDs in parallel
        const fetchPromises = wishlistIds.map(async (id) => {
          // See if we already have it resolved in state to avoid re-fetching
          const cached = resolvedItems.find(item => item.id === id);
          if (cached) return cached;
          
          return await productsAPI.getProductDetails(id);
        });

        const results = await Promise.all(fetchPromises);
        // Clean up any failed requests (which would return null or throw)
        const validResults = results.filter(Boolean);
        setResolvedItems(validResults);
      } catch (err) {
        console.error("Failed to fetch wishlist details:", err);
        setError("Failed to load wishlist details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistDetails();
  }, [wishlistIds]);

  // Handle deletions: immediately filter resolved items so UI responds instantly
  const activeResolvedItems = resolvedItems.filter(item => wishlistIds.includes(item.id));

  if (wishlistIds.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 sm:p-12 shadow-sm max-w-lg mx-auto">
          <EmptyState
            icon={HiOutlineHeart}
            title="Your Wishlist is Empty"
            message="You haven't saved any items to your wishlist yet. Browse our collections to find items you love."
            actionLabel="Discover Products"
            actionLink="/products"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Page Header */}
      <div className="mb-8 border-b border-gray-150 dark:border-dark-border/50 pb-5">
        <h1 className="text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
          Saved Wishlist
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          View your favorited premium products or move them to your shopping bag.
        </p>
      </div>

      {loading && activeResolvedItems.length === 0 ? (
        <div className="py-20 flex justify-center">
          <Loader />
        </div>
      ) : error && activeResolvedItems.length === 0 ? (
        <div className="text-center py-12 text-sm font-semibold text-red-500 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-2xl p-6">
          {error}
        </div>
      ) : (
        /* Grid of Wishlist Items */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeResolvedItems.map((item) => (
            <div key={item.id} className="animate-fadeIn">
              <WishlistItem item={item} />
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Wishlist;
