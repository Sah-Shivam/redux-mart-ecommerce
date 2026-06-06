import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartSummary } from '../../features/cart/cartSelectors';
import { formatPrice } from '../../utils/helpers';
import Button from '../common/Button';
import { HiOutlineShieldCheck } from 'react-icons/hi';

const CartSummary = ({ onCheckout, customSummary }) => {
  const reduxSummary = useSelector(selectCartSummary);
  const { subtotal, discountAmount, shipping, tax, total } = customSummary || reduxSummary;

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-2xl p-6 space-y-6 shadow-sm sticky top-24">
      <h3 className="text-lg font-bold font-display text-gray-950 dark:text-gray-50 border-b border-gray-100 dark:border-dark-border/50 pb-4">
        Order Summary
      </h3>

      <div className="space-y-3.5 text-sm font-semibold">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-500 dark:text-gray-400">
          <span>Subtotal</span>
          <span className="text-gray-850 dark:text-gray-200">{formatPrice(subtotal)}</span>
        </div>

        {/* Discount */}
        {discountAmount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-450 font-bold">
            <span>Discount (Promo/Sale)</span>
            <span>-{formatPrice(discountAmount)}</span>
          </div>
        )}

        {/* Shipping */}
        <div className="flex justify-between text-gray-500 dark:text-gray-400">
          <span>Shipping</span>
          <span className="text-gray-850 dark:text-gray-200">
            {shipping === 0 ? (
              <span className="text-emerald-600 dark:text-emerald-450 font-bold">FREE</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>

        {/* Tax */}
        <div className="flex justify-between text-gray-500 dark:text-gray-400">
          <span>Estimated Tax (8%)</span>
          <span className="text-gray-850 dark:text-gray-200">{formatPrice(tax)}</span>
        </div>

        <hr className="border-gray-100 dark:border-dark-border/50 my-2" />

        {/* Total */}
        <div className="flex justify-between text-base font-black text-gray-950 dark:text-gray-50">
          <span>Order Total</span>
          <span className="text-lg text-blue-650 dark:text-blue-400 font-extrabold">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Free Shipping Hint */}
      {shipping > 0 && (
        <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-xl p-3 text-2xs font-bold text-blue-700 dark:text-blue-300 leading-relaxed">
          Add <span className="underline">${(100 - (subtotal - discountAmount)).toFixed(2)}</span> more to your cart to unlock <span className="uppercase">Free Shipping</span>!
        </div>
      )}

      {/* Checkout button */}
      <Button
        onClick={onCheckout}
        variant="primary"
        fullWidth
        size="lg"
        disabled={total === 0}
      >
        Proceed to Checkout
      </Button>

      {/* Security note */}
      <div className="flex items-center justify-center gap-1.5 text-2xs text-gray-400 font-bold pt-1">
        <HiOutlineShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
        <span>Secure 256-bit SSL Checkout</span>
      </div>

    </div>
  );
};

export default React.memo(CartSummary);
