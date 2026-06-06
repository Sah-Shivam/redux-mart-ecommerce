import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllProducts, fetchCategoriesList } from '../../features/products/productsSlice';
import {
  selectProductsList,
  selectCategoriesList,
  selectProductsLoading,
  selectCategoriesLoading
} from '../../features/products/productsSelectors';

// Components
import HeroSection from '../../components/hero/HeroSection';
import CategoryList from '../../components/category/CategoryList';
import ProductGrid from '../../components/product/ProductGrid';
import Button from '../../components/common/Button';

// Icons
import { HiOutlineMail, HiOutlineCheckCircle, HiOutlineGift, HiOutlineTruck, HiOutlineSparkles } from 'react-icons/hi';
import { RiSecurePaymentLine } from 'react-icons/ri';
import featuredJson from '../../mock/products/featuredProducts.json';

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProductsList);
  const categories = useSelector(selectCategoriesList);
  const productsLoading = useSelector(selectProductsLoading);
  const categoriesLoading = useSelector(selectCategoriesLoading);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Fetch initial data
  useEffect(() => {
    dispatch(fetchAllProducts());
    dispatch(fetchCategoriesList());
  }, [dispatch]);

  // Compute products lists
  // Featured products fallback to local featured json if main list is loading or empty
  const featuredProducts = products.length > 0 
    ? products.filter(p => p.rating >= 4.8).slice(0, 4) 
    : featuredJson.slice(0, 4);

  // Top Rated Products (rating >= 4.6)
  const topRatedProducts = products
    .filter(p => p.rating >= 4.5 && p.rating < 4.8)
    .slice(0, 4);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      
      {/* 1. Hero Section */}
      <HeroSection />

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl p-6 sm:p-8 shadow-sm text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
              <HiOutlineTruck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm sm:text-base font-display">Free Shipping</h4>
              <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">On all premium orders over $100</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:border-x sm:border-gray-150 dark:sm:border-dark-border sm:px-6 lg:px-10">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <RiSecurePaymentLine className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm sm:text-base font-display">Secure Payment</h4>
              <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">SSL encrypted card transactions</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl">
              <HiOutlineGift className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm sm:text-base font-display">Member Perks</h4>
              <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">Exclusive sales and point systems</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
              Browse Categories
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              Select a category to discover curated lifestyle products.
            </p>
          </div>
        </div>
        <CategoryList categories={categories} isLoading={categoriesLoading} limit={5} />
      </section>

      {/* 3. Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-1 rounded-md">
            <HiOutlineSparkles className="w-4 h-4" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
            Featured Masterpieces
          </h2>
        </div>
        <ProductGrid products={featuredProducts} isLoading={productsLoading} skeletonCount={4} />
      </section>

      {/* 4. Top Rated Products */}
      {topRatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
            Top Rated Products
          </h2>
          <ProductGrid products={topRatedProducts} isLoading={productsLoading} skeletonCount={4} />
        </section>
      )}

      {/* 5. Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_40%)] pointer-events-none" />
          <div className="relative max-w-2xl mx-auto text-center space-y-6">
            
            <div className="flex justify-center">
              <div className="p-3.5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/15 text-white animate-bounce">
                <HiOutlineMail className="w-8 h-8" />
              </div>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight">
              Unlock 15% Off Your First Order
            </h2>
            <p className="text-sm sm:text-base text-blue-100 max-w-lg mx-auto leading-relaxed font-medium">
              Join the ReduxMart mailing list. Receive updates on secret drops, seasonal sales, and member-only pricing.
            </p>

            {newsletterSubscribed ? (
              <div className="flex items-center justify-center gap-2 text-emerald-300 font-bold bg-white/10 border border-emerald-500/25 rounded-2xl p-4 animate-scaleUp">
                <HiOutlineCheckCircle className="w-5 h-5 shrink-0" />
                <span>Subscription Successful! Check your email for your promo code.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-grow bg-white text-gray-900 placeholder-gray-400 text-sm font-semibold rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-blue-600"
                />
                <Button type="submit" variant="secondary" className="!bg-white !text-blue-700 hover:!bg-blue-50 font-black tracking-wide shrink-0">
                  Subscribe
                </Button>
              </form>
            )}
            
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
