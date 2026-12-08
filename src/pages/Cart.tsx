import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { PageTransition } from '../components/PageTransition';
import { EditorialImage } from '../components/EditorialImage';

export const Cart: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState<{ valid: boolean; message: string } | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(code);
    setFeedback(res);
    if (res.valid) setCode('');
  };

  return (
    <PageTransition>
      <section className="py-14 sm:py-24 bg-[#F7F4EF] min-h-[70vh]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="editorial-label text-[#A18B69] mb-2">YOUR SELECTION</p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light mb-12">Shopping Bag</h1>

          {items.length === 0 ? (
            <div className="py-16 border-y border-[#171614]/15 text-center space-y-5">
              <p className="font-serif text-3xl font-light">Your shopping bag is empty.</p>
              <p className="text-sm text-[#171614]/65">
                Discover our considered formulations to begin your ritual.
              </p>
              <Link
                to="/shop"
                className="inline-block px-8 py-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26]"
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 divide-y divide-[#171614]/12 border-t border-b border-[#171614]/15">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-6 flex gap-5 sm:gap-7">
                    <Link
                      to={`/products/${product.slug}`}
                      className="w-24 sm:w-28 aspect-[3/4] bg-[#E9E1D4] shrink-0 overflow-hidden"
                    >
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#A18B69]">
                            {product.category}
                          </p>
                          <Link
                            to={`/products/${product.slug}`}
                            className="font-serif text-2xl font-light hover:text-[#A18B69]"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#171614]/60 mt-1">{product.size}</p>
                        </div>
                        <p className="text-base font-medium tabular-nums">
                          {formatINR(product.price * quantity)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="inline-flex items-center border border-[#171614]/20">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="px-3 py-1.5 hover:bg-[#E9E1D4] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-xs tabular-nums">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="px-3 py-1.5 hover:bg-[#E9E1D4] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#171614]/60 hover:text-[#171614] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 bg-[#E9E1D4]/55 p-7 border border-[#171614]/12 self-start space-y-6">
                <h2 className="font-serif text-3xl font-light">Order Summary</h2>

                <form onSubmit={handleApply} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Demo code: ELORE10 or RITUAL15"
                      className="flex-1 bg-[#F7F4EF] border border-[#171614]/20 px-3 py-2.5 text-xs focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 border border-[#171614] editorial-label hover:bg-[#171614] hover:text-[#F7F4EF] transition-colors cursor-pointer"
                    >
                      APPLY
                    </button>
                  </div>
                  {feedback && (
                    <p
                      className={`text-xs ${
                        feedback.valid ? 'text-[#5b6f47]' : 'text-[#8c3d3d]'
                      }`}
                    >
                      {feedback.message}
                    </p>
                  )}
                  {couponCode && (
                    <div className="flex justify-between text-xs text-[#A18B69]">
                      <span>Active privilege: {couponCode}</span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                <div className="space-y-2.5 text-sm pt-2 border-t border-[#171614]/12">
                  <div className="flex justify-between">
                    <span className="text-[#171614]/70">Subtotal</span>
                    <span className="tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#A18B69]">
                      <span>Discount</span>
                      <span className="tabular-nums">− {formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#171614]/70">Shipping</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-medium pt-3 border-t border-[#171614]/12">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
                <Link
                  to="/shop"
                  className="block text-center editorial-label underline underline-offset-4 text-[#171614]/70 hover:text-[#171614]"
                >
                  CONTINUE SHOPPING
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
