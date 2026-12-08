import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { EditorialImage } from './EditorialImage';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    freeShippingThreshold,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.valid) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-[#171614]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[440px] bg-[#F7F4EF] text-[#171614] flex flex-col border-l border-[#171614]/15"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#171614]/15 flex items-center justify-between">
              <div>
                <p className="editorial-label text-[#A18B69]">YOUR SELECTION</p>
                <h2 className="font-serif text-2xl font-light mt-0.5">Shopping Bag</h2>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="p-2 hover:opacity-65 transition-opacity cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.25]" />
              </button>
            </div>

            {/* Complimentary Shipping Meter */}
            <div className="px-6 py-3.5 bg-[#E9E1D4]/65 border-b border-[#171614]/10">
              <p className="text-xs text-[#171614]/85 mb-2">
                {remainingForFreeShipping === 0 && items.length > 0
                  ? 'You have unlocked complimentary shipping across India.'
                  : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
              </p>
              <div className="h-[2px] w-full bg-[#171614]/15 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-[#A18B69]"
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif text-2xl font-light mb-2">
                    Your bag is currently quiet.
                  </p>
                  <p className="text-sm text-[#171614]/65 max-w-xs mb-6">
                    Explore our considered formulations to begin crafting your daily ritual.
                  </p>
                  <button
                    onClick={() => {
                      closeDrawer();
                      navigate('/shop');
                    }}
                    className="px-7 py-3.5 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer"
                  >
                    EXPLORE FORMULATIONS
                  </button>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#171614]/10 last:border-b-0"
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      onClick={closeDrawer}
                      className="w-20 h-24 bg-[#E9E1D4] shrink-0 overflow-hidden"
                    >
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/products/${product.slug}`}
                            onClick={closeDrawer}
                            className="font-serif text-lg hover:text-[#A18B69] transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#171614]/60">{product.size}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#171614]/45 hover:text-[#171614] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-[#171614]/20">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1 hover:bg-[#E9E1D4] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="px-2.5 py-1 hover:bg-[#E9E1D4] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-sm font-medium tabular-nums">
                          {formatINR(product.price * quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#171614]/15 bg-[#F7F4EF] space-y-4">
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Privilege code (e.g. ELORE10)"
                    className="flex-1 bg-transparent border border-[#171614]/20 px-3 py-2 text-xs focus:outline-none focus:border-[#171614]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-[#171614] editorial-label hover:bg-[#171614] hover:text-[#F7F4EF] transition-colors cursor-pointer"
                  >
                    APPLY
                  </button>
                </form>

                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.valid ? 'text-[#5b6f47]' : 'text-[#8c3d3d]'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}

                {couponCode && (
                  <div className="flex items-center justify-between text-xs text-[#A18B69]">
                    <span>Code Applied: {couponCode}</span>
                    <button onClick={removeCoupon} className="underline cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 text-sm pt-1">
                  <div className="flex justify-between text-[#171614]/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#A18B69]">
                      <span>Privilege Discount</span>
                      <span className="tabular-nums">− {formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#171614]/75">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-base pt-2 border-t border-[#171614]/10">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => {
                      closeDrawer();
                      navigate('/cart');
                    }}
                    className="py-3.5 border border-[#171614] editorial-label hover:bg-[#E9E1D4] transition-colors cursor-pointer"
                  >
                    VIEW BAG
                  </button>
                  <button
                    onClick={() => {
                      closeDrawer();
                      navigate('/checkout');
                    }}
                    className="py-3.5 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer"
                  >
                    CHECKOUT
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
