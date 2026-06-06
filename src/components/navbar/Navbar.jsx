import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser, selectIsAuthenticated } from '../../features/auth/authSelectors';
import { logout } from '../../features/auth/authSlice';
import { selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import { setSearchFilter } from '../../features/products/productsSlice';

// Icons
import {
  HiOutlineSparkles,
  HiOutlineShoppingBag,
  HiOutlineHeart,
  HiOutlineSearch,
  HiMenu,
  HiX,
  HiOutlineBell,
  HiOutlineUser,
  HiOutlineClipboardList,
  HiOutlineTemplate,
  HiOutlineCog,
  HiOutlineQuestionMarkCircle
} from 'react-icons/hi';
import { RiLogoutBoxRLine } from 'react-icons/ri';
import notificationsData from '../../mock/notifications/notifications.json';

// Import Cart Selectors directly to be safe
import { selectCartTotalQuantity as selectCartQty } from '../../features/cart/cartSelectors';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const cartCount = useSelector(selectCartQty);
  const wishlistItems = useSelector(selectWishlistItems);
  const wishlistCount = wishlistItems.length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  // Unread Notifications Count
  const unreadNotificationsCount = notificationsData.filter(n => !n.read).length;

  // Sync: Close menus on route change
  useEffect(() => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Click Outside Close
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        profileDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [profileDropdownOpen]);

  // ESC Close and keyboard access
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchFilter(searchVal));
    navigate('/products');
    setSearchVal('');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Profile avatar fallback (initial letter or general image)
  const userAvatar = user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=2563EB&color=fff&bold=true`;

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300 glass border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-blue-600 text-white p-2 rounded-xl shadow-md shadow-blue-500/20">
              <HiOutlineSparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-black font-display tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              REDUX MART
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search premium products..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-gray-100/80 border border-gray-200 text-sm rounded-full pl-5 pr-12 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 px-3.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center"
            >
              <HiOutlineSearch className="w-4 h-4" />
            </button>
          </form>

          {/* Navigation Actions - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
            <Link to="/" className="text-gray-650 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-gray-650 hover:text-blue-600 transition-colors">
              Products
            </Link>
          </nav>

          {/* Icon Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            
            {/* Notifications */}
            {isAuthenticated && (
              <Link
                to="/notifications"
                className="relative p-2.5 rounded-full hover:bg-gray-100 text-gray-655 transition-colors"
                aria-label="Notifications"
              >
                <HiOutlineBell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1 right-1 bg-blue-600 text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full">
                    {unreadNotificationsCount}
                  </span>
                )}
              </Link>
            )}

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-full hover:bg-gray-100 text-gray-655 transition-colors"
              aria-label="Wishlist"
            >
              <HiOutlineHeart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-full hover:bg-gray-100 text-gray-655 transition-colors"
              aria-label="Cart"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-blue-600 text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Profile / Auth Action */}
            {isAuthenticated ? (
              <div className="relative shrink-0">
                {/* Profile Trigger */}
                <button
                  ref={triggerRef}
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 focus:outline-none group"
                  aria-expanded={profileDropdownOpen}
                  aria-haspopup="true"
                  id="profile-dropdown-trigger"
                >
                  <img
                    src={userAvatar}
                    alt={user?.name || 'User Profile'}
                    className="w-9 h-9 rounded-full object-cover border border-gray-200 shadow-sm group-hover:border-blue-500 transition-colors"
                  />
                  <span className="hidden sm:inline text-xs font-bold text-gray-650 group-hover:text-blue-650 select-none">
                    Hi, {user?.name?.split(' ')[0]}
                  </span>
                </button>

                {/* Profile Dropdown Menu */}
                {profileDropdownOpen && (
                  <div
                    ref={dropdownRef}
                    className="absolute right-0 mt-3.5 w-64 bg-white border border-gray-150 rounded-2xl shadow-xl overflow-hidden py-2.5 z-50 animate-scaleUp font-semibold text-sm text-gray-700"
                    id="profile-dropdown-menu"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    {/* User Header */}
                    <div className="px-5 py-3.5 border-b border-gray-100 flex items-center gap-3">
                      <img
                        src={userAvatar}
                        alt=""
                        className="w-10 h-10 rounded-full object-cover border border-gray-100"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-gray-950 truncate">{user?.name}</span>
                        <span className="text-2xs text-gray-400 font-medium truncate">{user?.email}</span>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="p-1 space-y-0.5">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineTemplate className="w-5 h-5 text-gray-400" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineUser className="w-5 h-5 text-gray-400" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineClipboardList className="w-5 h-5 text-gray-400" />
                        <span>My Orders</span>
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineHeart className="w-5 h-5 text-gray-400" />
                        <span>Wishlist</span>
                      </Link>
                      <Link
                        to="/cart"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineShoppingBag className="w-5 h-5 text-gray-400" />
                        <span>Cart</span>
                      </Link>
                      <Link
                        to="/notifications"
                        className="flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <div className="flex items-center gap-3">
                          <HiOutlineBell className="w-5 h-5 text-gray-400" />
                          <span>Notifications</span>
                        </div>
                        {unreadNotificationsCount > 0 && (
                          <span className="bg-blue-600 text-white text-3xs px-2 py-0.5 rounded-full font-black">
                            {unreadNotificationsCount}
                          </span>
                        )}
                      </Link>
                      <Link
                        to="#"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineCog className="w-5 h-5 text-gray-400" />
                        <span>Settings</span>
                      </Link>
                      <Link
                        to="#"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:text-blue-650 transition-colors"
                        role="menuitem"
                      >
                        <HiOutlineQuestionMarkCircle className="w-5 h-5 text-gray-400" />
                        <span>Help &amp; Support</span>
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 mt-1.5 pt-1.5 px-1.5">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-red-50 text-red-550 transition-colors text-left"
                        role="menuitem"
                      >
                        <RiLogoutBoxRLine className="w-5 h-5" />
                        <span>Logout</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-blue-600 rounded-full text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full hover:bg-gray-100 text-gray-655 md:hidden transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md animate-slideDown shadow-lg">
          <div className="px-4 py-4 space-y-4">
            
            {/* Search - Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-gray-100 border border-gray-200 text-sm rounded-full pl-5 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-blue-600 text-white rounded-full flex items-center justify-center"
              >
                <HiOutlineSearch className="w-4.5 h-4.5" />
              </button>
            </form>

            {/* Navigation Links */}
            <div className="flex flex-col gap-2 font-semibold">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              >
                Products
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              >
                Wishlist
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              >
                Cart
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-750 transition-colors border-t border-gray-100 pt-2"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-755 transition-colors"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-755 transition-colors"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/notifications"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-755 transition-colors"
                  >
                    Notifications ({unreadNotificationsCount})
                  </Link>
                </>
              )}
            </div>

            {/* Auth Actions - Mobile */}
            <div className="border-t border-gray-200 pt-4">
              {isAuthenticated ? (
                <div className="flex items-center justify-between px-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-medium">Logged in as</span>
                    <span className="text-sm font-bold text-gray-800">{user?.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-sm text-red-550 font-bold hover:underline"
                  >
                    <RiLogoutBoxRLine className="w-5 h-5" /> Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all"
                >
                  Sign In
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
