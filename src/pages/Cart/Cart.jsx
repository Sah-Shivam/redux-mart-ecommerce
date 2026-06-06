import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectCartItems } from '../../features/cart/cartSelectors';
import { clearCart } from '../../features/cart/cartSlice';
import { productsAPI } from '../../features/products/productsAPI';
import { getDiscountedPrice } from '../../utils/helpers';
import { HiOutlineShoppingBag, HiCheckCircle, HiArrowLeft } from 'react-icons/hi';

// Components
import CartItem from '../../components/cart/CartItem';
import CartSummary from '../../components/cart/CartSummary';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems); // [{ id, quantity }]

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [resolvedItems, setResolvedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const resolveCart = async () => {
      if (cartItems.length === 0) {
        setResolvedItems([]);
        return;
      }

      // Check if there are any IDs in cartItems that are NOT yet in resolvedItems
      const missingIds = cartItems.filter(item => !resolvedItems.some(r => r.id === item.id)).map(item => item.id);

      if (missingIds.length > 0) {
        setLoading(true);
        try {
          const fetchedPromises = missingIds.map(id => productsAPI.getProductDetails(id));
          const fetchedDetails = await Promise.all(fetchedPromises);
          const validDetails = fetchedDetails.filter(Boolean);

          setResolvedItems(prev => {
            // Merge newly fetched details
            const updated = [...prev];
            validDetails.forEach(details => {
              if (!updated.some(u => u.id === details.id)) {
                updated.push(details);
              }
            });
            return updated;
          });
        } catch (err) {
          console.error("Failed to fetch cart item details:", err);
          setError("Could not retrieve some product details. Please try again.");
        } finally {
          setLoading(false);
        }
      }
    };

    resolveCart();
  }, [cartItems]);

  const handleCheckout = () => {
    const randomId = `VV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randomId);
    setCheckoutModalOpen(true);
  };

  const handleCloseSuccessModal = () => {
    setCheckoutModalOpen(false);
    dispatch(clearCart());
    navigate('/');
  };

  // Keep quantities in sync and filter out deleted items
  const activeResolvedItems = cartItems.map(item => {
    const details = resolvedItems.find(r => r.id === item.id);
    if (!details) return null;
    return {
      ...details,
      quantity: item.quantity
    };
  }).filter(Boolean);

  const calculateSummary = (items) => {
    const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const discountedSubtotal = items.reduce((total, item) => {
      const discounted = getDiscountedPrice(item.price, item.discountPercentage);
      return total + (discounted * item.quantity);
    }, 0);
    const discountAmount = subtotal - discountedSubtotal;
    const shipping = discountedSubtotal > 100 || discountedSubtotal === 0 ? 0 : 9.99;
    const tax = discountedSubtotal * 0.08;
    const total = discountedSubtotal + shipping + tax;

    return {
      subtotal,
      discountAmount,
      shipping,
      tax,
      total
    };
  };

  const currentSummary = calculateSummary(activeResolvedItems);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 sm:p-12 shadow-sm max-w-lg mx-auto">
          <EmptyState
            icon={HiOutlineShoppingBag}
            title="Your Shopping Bag is Empty"
            message="Looks like you haven't added anything to your cart yet. Discover our latest arrivals and premium selections."
            actionLabel="Continue Shopping"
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
          Shopping Bag
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          Manage items, adjust quantities, and finalize your order.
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
        /* Cart Grid Layout */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Items Listing Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between px-1">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-blue-650 transition-colors"
              >
                <HiArrowLeft className="w-4.5 h-4.5" /> Add More Products
              </Link>
            </div>
            
            <div className="space-y-4">
              {activeResolvedItems.map((item) => (
                <div key={item.id} className="animate-fadeIn">
                  <CartItem item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Summary Column */}
          <div>
            <CartSummary onCheckout={handleCheckout} customSummary={currentSummary} />
          </div>

        </div>
      )}

      {/* Checkout Success Modal overlay */}
      <Modal
        isOpen={checkoutModalOpen}
        onClose={handleCloseSuccessModal}
        title="Order Placed Successfully!"
        size="md"
        closeOnOutsideClick={false}
      >
        <div className="text-center p-4 space-y-6">
          <div className="flex justify-center text-emerald-500">
            <HiCheckCircle className="w-16 h-16 animate-bounce" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-bold font-display text-gray-950 dark:text-gray-50">
              Thank You for Your Order!
            </h2>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed font-semibold">
              Your transaction has been processed securely. We have sent a confirmation details invoice to your email.
            </p>
          </div>

          {/* Transaction Metadata */}
          <div className="bg-gray-50 dark:bg-dark-bg border border-gray-150 dark:border-dark-border rounded-xl p-4 font-bold text-xs max-w-xs mx-auto space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-gray-400">Order ID:</span>
              <span className="text-gray-900 dark:text-gray-105 select-all">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Payment Status:</span>
              <span className="text-emerald-600 dark:text-emerald-450 uppercase">Completed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Estimated Delivery:</span>
              <span className="text-gray-950 dark:text-gray-50">3–5 Business Days</span>
            </div>
          </div>

          <div className="pt-2">
            <Button onClick={handleCloseSuccessModal} variant="primary" fullWidth size="lg">
              Return to Homepage
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default Cart;
