import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ordersData from '../../mock/orders/orders.json';
import { formatPrice } from '../../utils/helpers';
import {
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineSearch,
  HiOutlineCalendar,
  HiOutlineCreditCard,
  HiOutlineTruck,
  HiOutlineClipboardList
} from 'react-icons/hi';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedOrders, setExpandedOrders] = useState({});

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  // Status mapping to tab filters
  const tabs = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  // Filter logic
  const filteredOrders = ordersData.filter(order => {
    // Tab match
    const tabMatch = activeTab === 'All' || order.status.toLowerCase() === activeTab.toLowerCase();
    // Search query match
    const searchMatch = order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.products.some(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return tabMatch && searchMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Title & Breadcrumb */}
      <div className="mb-8 border-b border-gray-150 dark:border-dark-border/50 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
            My Purchase Orders
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
            Check the shipping status of your orders, print invoices, or manage refunds.
          </p>
        </div>
        
        {/* Search Input */}
        <div className="relative w-full md:w-80 shrink-0">
          <input
            type="text"
            placeholder="Search order ID or items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-dark-border text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <HiOutlineSearch className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-gray-200 dark:border-dark-border mb-8 overflow-x-auto gap-2 scrollbar-none">
        {tabs.map((tab) => {
          const count = ordersData.filter(o => tab === 'All' || o.status.toLowerCase() === tab.toLowerCase()).length;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent text-gray-450 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' 
                  : 'bg-gray-100 text-gray-500 dark:bg-dark-bg'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6">
            <HiOutlineClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-base font-bold text-gray-950 dark:text-gray-50">No orders found</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto leading-relaxed">
              We couldn't find any orders matching your selected filters or search terms. Try searching another ID or product.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isExpanded = !!expandedOrders[order.orderId];
            return (
              <div
                key={order.orderId}
                className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleExpand(order.orderId)}
                  className="p-5 sm:p-6 cursor-pointer flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 select-none hover:bg-gray-50/50 dark:hover:bg-dark-bg/20 transition-colors"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 flex-1 w-full text-xs font-bold">
                    {/* Order ID & Date */}
                    <div className="space-y-1">
                      <span className="text-gray-400 uppercase tracking-wider block text-3xs font-extrabold">Order Info</span>
                      <span className="text-sm font-black text-gray-900 dark:text-gray-50 block">{order.orderId}</span>
                      <span className="text-gray-450 flex items-center gap-1 font-semibold text-[11px]">
                        <HiOutlineCalendar className="w-3.5 h-3.5" />
                        {new Date(order.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>

                    {/* Total Amount */}
                    <div className="space-y-1">
                      <span className="text-gray-400 uppercase tracking-wider block text-3xs font-extrabold">Total Value</span>
                      <span className="text-sm font-black text-blue-600 dark:text-blue-400 block">{formatPrice(order.totalAmount)}</span>
                      <span className="text-gray-450 flex items-center gap-1 font-semibold text-[11px]">
                        <HiOutlineCreditCard className="w-3.5 h-3.5" />
                        {order.paymentMethod}
                      </span>
                    </div>

                    {/* Products summary count */}
                    <div className="space-y-1">
                      <span className="text-gray-400 uppercase tracking-wider block text-3xs font-extrabold">Quantity</span>
                      <span className="text-sm font-black text-gray-900 dark:text-gray-50 block">
                        {order.products.reduce((acc, curr) => acc + curr.quantity, 0)} {order.products.length > 1 ? 'Items' : 'Item'}
                      </span>
                      <span className="text-gray-450 block font-semibold text-[11px]">
                        {order.products.length} distinct items
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div className="space-y-1">
                      <span className="text-gray-400 uppercase tracking-wider block text-3xs font-extrabold">Status</span>
                      <div>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
                            : order.status === 'Cancelled'
                            ? 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400'
                        }`}>
                          {order.status === 'Shipped' || order.status === 'Processing' ? (
                            <span className="relative flex h-2 w-2 mr-1">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                            </span>
                          ) : null}
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expand Chevron Icon */}
                  <div className="flex items-center gap-2 self-end lg:self-center">
                    <span className="text-2xs font-bold text-gray-400 hidden sm:inline">
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </span>
                    <div className="p-2 bg-gray-50 dark:bg-dark-bg border border-gray-150 dark:border-dark-border rounded-xl text-gray-500">
                      {isExpanded ? <HiOutlineChevronUp className="w-4 h-4" /> : <HiOutlineChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Accordion Expandable Content Panel */}
                {isExpanded && (
                  <div className="border-t border-gray-100 dark:border-dark-border/50 bg-gray-50/40 dark:bg-dark-bg/10 p-5 sm:p-6 space-y-6">
                    {/* Item Row list */}
                    <div className="space-y-4">
                      {order.products.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-4 p-3 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border/60 rounded-xl"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            {/* Small product photo */}
                            <Link to={`/products/${product.id}`} className="w-14 h-14 bg-gray-50 dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1">
                              <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="max-h-full max-w-full object-contain rounded-md"
                              />
                            </Link>
                            
                            <div className="min-w-0">
                              <Link to={`/products/${product.id}`} className="hover:text-blue-600 transition-colors">
                                <h4 className="font-bold text-xs sm:text-sm text-gray-950 dark:text-gray-50 truncate">
                                  {product.title}
                                </h4>
                              </Link>
                              <span className="text-3xs text-gray-400 font-semibold block mt-0.5">
                                Unit Price: {formatPrice(product.price)} &times; {product.quantity}
                              </span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-black text-xs sm:text-sm text-gray-950 dark:text-gray-50">
                              {formatPrice(product.price * product.quantity)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions and tracking logs */}
                    <div className="pt-4 border-t border-gray-150 dark:border-dark-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-bold">
                      <div className="flex items-center gap-2 text-gray-500">
                        <HiOutlineTruck className="w-4 h-4 text-gray-400" />
                        <span className="text-[11px] font-semibold">
                          {order.status === 'Delivered'
                            ? 'Delivered securely to doorstep address.'
                            : order.status === 'Cancelled'
                            ? 'Order cancellation complete.'
                            : 'Expected delivery: 3-5 Business Days.'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 w-full sm:w-auto">
                        <button
                          onClick={() => alert(`Downloading Invoice PDF for ${order.orderId}... (Mock)`)}
                          className="flex-1 sm:flex-none px-4 py-2 border border-gray-250 dark:border-dark-border rounded-xl text-gray-650 dark:text-gray-350 hover:bg-gray-50 dark:hover:bg-dark-card active:scale-95 transition-all"
                        >
                          Invoice PDF
                        </button>
                        {order.status === 'Delivered' && (
                          <button
                            onClick={() => alert('Opening review box... (Mock)')}
                            className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
                          >
                            Write Review
                          </button>
                        )}
                        {(order.status === 'Processing' || order.status === 'Shipped') && (
                          <button
                            onClick={() => alert(`Tracking details for: ${order.orderId} (Mock)`)}
                            className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all animate-pulse"
                          >
                            Track Package
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Orders;
