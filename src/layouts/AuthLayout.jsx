import React from 'react';
import { Outlet, Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../features/auth/authSelectors';
import { HiOutlineSparkles } from 'react-icons/hi';

const AuthLayout = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);


  // Redirect to Home if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-950 transition-colors duration-300">

      {/* Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 justify-center lg:justify-start">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <HiOutlineSparkles className="w-6 h-6 animate-pulse" />
            </div>
            <Link to="/" className="text-2xl font-black font-display tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              REDUX MART
            </Link>
          </div>
          
          <Outlet />
        </div>
      </div>

      {/* Hero Visual Panel (Hidden on Mobile/Tablet) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.15),transparent_50%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white px-12 w-full max-w-xl">
          <h1 className="text-4xl font-extrabold font-display leading-tight tracking-tight mb-4 animate-fadeIn">
            Elevate Your Everyday Style
          </h1>
          <p className="text-blue-100 font-medium text-base leading-relaxed mb-6 animate-fadeIn delay-100">
            Join ReduxMart today. Explore curated items, premium active noise canceling gear, and sleek home essentials.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-8 mt-8 text-center animate-fadeIn delay-200">
            <div>
              <div className="text-2xl font-black font-display text-white">10k+</div>
              <div className="text-xs text-blue-200 uppercase font-semibold tracking-wider mt-1">Curated Items</div>
            </div>
            <div>
              <div className="text-2xl font-black font-display text-white">4.9★</div>
              <div className="text-xs text-blue-200 uppercase font-semibold tracking-wider mt-1">Store Rating</div>
            </div>
            <div>
              <div className="text-2xl font-black font-display text-white">24/7</div>
              <div className="text-xs text-blue-200 uppercase font-semibold tracking-wider mt-1">Active Care</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
