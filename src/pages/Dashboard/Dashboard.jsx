import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCurrentUser } from '../../features/auth/authSelectors';
import { selectCartItems } from '../../features/cart/cartSelectors';
import { selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import ordersData from '../../mock/orders/orders.json';
import { formatPrice } from '../../utils/helpers';
import {
  HiOutlineShoppingBag,
  HiOutlineHeart,
  HiOutlineClipboardList,
  HiOutlineCurrencyDollar,
  HiOutlineArrowRight,
  HiOutlineUser,
  HiOutlineBell
} from 'react-icons/hi';

const Dashboard = () => {
  const user = useSelector(selectCurrentUser);
  const cartItems = useSelector(selectCartItems);
  const wishlistItems = useSelector(selectWishlistItems);

  // Stats Calculations
  const totalOrders = ordersData.length;
  
  // Sum only successful orders (Delivered, Shipped, Processing)
  const totalSpending = ordersData
    .filter(order => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  // Recent 3 orders
  const recentOrders = [...ordersData]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const stats = [
    {
      title: 'Total Spending',
      value: formatPrice(totalSpending),
      description: 'On all completed purchases',
      icon: HiOutlineCurrencyDollar,
      bgColor: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
      borderColor: 'border-emerald-100 dark:border-emerald-900/30'
    },
    {
      title: 'Total Orders',
      value: totalOrders,
      description: 'Placed order logs',
      icon: HiOutlineClipboardList,
      bgColor: 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400',
      borderColor: 'border-blue-100 dark:border-blue-900/30'
    },
    {
      title: 'Items in Cart',
      value: cartCount,
      description: 'Awaiting checkout',
      icon: HiOutlineShoppingBag,
      bgColor: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400',
      borderColor: 'border-indigo-100 dark:border-indigo-900/30'
    },
    {
      title: 'Saved in Wishlist',
      value: wishlistCount,
      description: 'Favorite items list',
      icon: HiOutlineHeart,
      bgColor: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400',
      borderColor: 'border-rose-100 dark:border-rose-900/30'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-10 shadow-xl mb-10">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 text-white text-2xs font-extrabold uppercase tracking-wider rounded-full backdrop-blur-md">
              Customer Account Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight">
              Welcome back, {user?.name || 'Customer'}!
            </h1>
            <p className="text-sm text-blue-100 max-w-xl font-medium">
              Manage your orders, browse saved items in your wishlist, update billing addresses, and keep tabs on system alerts.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-6 py-3 rounded-full hover:bg-blue-50 active:scale-95 transition-all shadow-md shadow-blue-900/10 text-sm shrink-0"
          >
            Explore Catalog
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className={`bg-white dark:bg-dark-card border ${stat.borderColor} rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-5`}
            >
              <div className={`p-4 rounded-xl ${stat.bgColor}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <span className="text-2xs font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                  {stat.title}
                </span>
                <span className="text-2xl font-black text-gray-900 dark:text-gray-50 block leading-tight">
                  {stat.value}
                </span>
                <span className="text-3xs font-semibold text-gray-400 block mt-0.5">
                  {stat.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold font-display text-gray-950 dark:text-gray-50">
              Recent Order History
            </h2>
            <Link
              to="/orders"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              View All <HiOutlineArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm">
            {recentOrders.length === 0 ? (
              <div className="p-10 text-center text-sm font-semibold text-gray-400">
                No orders found.
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-dark-border/50">
                {recentOrders.map((order) => (
                  <div key={order.orderId} className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-gray-900 dark:text-gray-150">
                          {order.orderId}
                        </span>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
                            : order.status === 'Cancelled'
                            ? 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <span className="text-3xs text-gray-400 font-semibold block">
                        Placed on {new Date(order.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-left sm:text-right">
                        <span className="text-xs text-gray-400 font-semibold block">Total Amount</span>
                        <span className="font-black text-sm text-gray-950 dark:text-gray-50">
                          {formatPrice(order.totalAmount)}
                        </span>
                      </div>
                      <Link
                        to="/orders"
                        className="px-3.5 py-1.5 border border-gray-200 dark:border-dark-border rounded-lg text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors shrink-0"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-display text-gray-950 dark:text-gray-50">
            Account Management
          </h2>
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-3">
            <Link
              to="/profile"
              className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50/10 transition-all text-sm font-bold text-gray-750 dark:border-dark-border dark:text-gray-300"
            >
              <div className="bg-gray-100 dark:bg-dark-bg p-2 rounded-lg text-gray-500">
                <HiOutlineUser className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <span className="block font-black text-gray-900 dark:text-gray-50">Profile Settings</span>
                <span className="block text-3xs font-semibold text-gray-400">Update personal and address info</span>
              </div>
            </Link>

            <Link
              to="/notifications"
              className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50/10 transition-all text-sm font-bold text-gray-750 dark:border-dark-border dark:text-gray-300"
            >
              <div className="bg-gray-100 dark:bg-dark-bg p-2 rounded-lg text-gray-500">
                <HiOutlineBell className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <span className="block font-black text-gray-900 dark:text-gray-50">Notification Center</span>
                <span className="block text-3xs font-semibold text-gray-400">Read system messages and discounts</span>
              </div>
            </Link>

            <Link
              to="/orders"
              className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50/10 transition-all text-sm font-bold text-gray-750 dark:border-dark-border dark:text-gray-300"
            >
              <div className="bg-gray-100 dark:bg-dark-bg p-2 rounded-lg text-gray-500">
                <HiOutlineClipboardList className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <span className="block font-black text-gray-900 dark:text-gray-50">My Purchase Logs</span>
                <span className="block text-3xs font-semibold text-gray-400">Track shipments and status counters</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
