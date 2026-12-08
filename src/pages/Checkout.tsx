import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { PageTransition } from '../components/PageTransition';

const INDIAN_STATES = [
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Kerala',
  'Uttar Pradesh',
  'Haryana',
  'Punjab',
  'Goa',
];

type PaymentOption = 'upi' | 'card' | 'netbanking';

export const Checkout: React.FC = () => {
  const { items, subtotal, discountAmount, shippingFee, total } = useCart();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pinCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>('upi');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = 'Valid email address is required.';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.address.trim()) nextErrors.address = 'Street address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim()))
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setPreviewSubmitted(true);
    }
  };

  if (items.length === 0) {
    return (
      <PageTransition>
        <section className="py-28 text-center px-5">
          <h1 className="font-serif text-4xl font-light mb-4">Your bag is empty</h1>
          <p className="text-sm text-[#171614]/65 mb-8">
            Please add formulations before previewing checkout.
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-4 bg-[#171614] text-[#F7F4EF] editorial-label"
          >
            EXPLORE FORMULATIONS
          </Link>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="py-12 sm:py-20 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Transparent Demonstration Banner */}
          <div className="mb-10 p-4 sm:p-5 bg-[#E9E1D4] border border-[#A18B69]/40 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#A18B69] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#171614]/85 leading-relaxed">
              <strong>Frontend Checkout Demonstration:</strong> This interface demonstrates ÉLORE’s shipping and payment selection flow for India. No real transactions or charges are processed here; secure Razorpay integration will be connected in the backend phase.
            </p>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-light mb-10">
            Checkout Demonstration
          </h1>

          {previewSubmitted ? (
            <div className="max-w-2xl bg-[#E9E1D4]/65 border border-[#171614]/15 p-8 sm:p-10 space-y-5">
              <p className="editorial-label text-[#A18B69]">DEMONSTRATION SUMMARY READY</p>
              <h2 className="font-serif text-3xl font-light">
                Form Validated — Ready for Razorpay Phase
              </h2>
              <p className="text-sm text-[#171614]/80 leading-relaxed">
                Thank you, <strong>{form.name}</strong>. Your shipping address in{' '}
                <strong>
                  {form.city}, {form.state} — {form.pinCode}
                </strong>{' '}
                and preferred payment interface (<strong>{paymentMethod.toUpperCase()}</strong>) have been validated in the frontend preview.{' '}
                <strong>No payment was processed and no order was placed.</strong>
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => setPreviewSubmitted(false)}
                  className="px-6 py-3 border border-[#171614] editorial-label hover:bg-[#E9E1D4] cursor-pointer"
                >
                  EDIT DETAILS
                </button>
                <Link
                  to="/shop"
                  className="px-6 py-3 bg-[#171614] text-[#F7F4EF] editorial-label"
                >
                  RETURN TO STOREFRONT
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Customer & Address Form */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-5">
                  <h2 className="font-serif text-2xl font-light border-b border-[#171614]/15 pb-3">
                    Client & Delivery Details (India)
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="editorial-label block mb-2">FULL NAME</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aarav Sharma"
                        className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      />
                      {errors.name && <p className="text-xs text-[#8c3d3d] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="editorial-label block mb-2">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#8c3d3d] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="editorial-label block mb-2">INDIAN MOBILE NUMBER</label>
                    <div className="flex">
                      <span className="px-3.5 py-3 border border-r-0 border-[#171614]/25 text-sm bg-[#E9E1D4]/50">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })
                        }
                        placeholder="98XXXXXXXX"
                        className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-[#8c3d3d] mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="editorial-label block mb-2">ADDRESS</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Apartment, Street, Locality"
                      className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                    />
                    {errors.address && (
                      <p className="text-xs text-[#8c3d3d] mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="editorial-label block mb-2">CITY</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Mumbai"
                        className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      />
                      {errors.city && <p className="text-xs text-[#8c3d3d] mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="editorial-label block mb-2">STATE</label>
                      <select
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full bg-[#F7F4EF] border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="editorial-label block mb-2">PIN CODE</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={form.pinCode}
                        onChange={(e) =>
                          setForm({ ...form, pinCode: e.target.value.replace(/\D/g, '') })
                        }
                        placeholder="400001"
                        className="w-full bg-transparent border border-[#171614]/25 px-3.5 py-3 text-sm focus:outline-none focus:border-[#171614]"
                      />
                      {errors.pinCode && (
                        <p className="text-xs text-[#8c3d3d] mt-1">{errors.pinCode}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Method Interface (Preview Only) */}
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-light border-b border-[#171614]/15 pb-3">
                    Payment Method Interface (Razorpay Planned)
                  </h2>

                  {[
                    {
                      id: 'upi' as const,
                      title: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                      desc: 'Instant UPI verification interface — enabled in live phase.',
                    },
                    {
                      id: 'card' as const,
                      title: 'Credit & Debit Cards (Visa, Mastercard, RuPay)',
                      desc: 'Encrypted card processing via Razorpay in live phase.',
                    },
                    {
                      id: 'netbanking' as const,
                      title: 'NetBanking & Wallets',
                      desc: 'HDFC, ICICI, SBI, Axis and major Indian banks.',
                    },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className={`block p-4 border cursor-pointer transition-colors ${
                        paymentMethod === option.id
                          ? 'border-[#171614] bg-[#E9E1D4]/55'
                          : 'border-[#171614]/20 hover:border-[#171614]/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === option.id}
                          onChange={() => setPaymentMethod(option.id)}
                          className="mt-1 accent-[#171614]"
                        />
                        <div>
                          <p className="text-sm font-medium">{option.title}</p>
                          <p className="text-xs text-[#171614]/65 mt-0.5">{option.desc}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-5 bg-[#E9E1D4]/55 p-7 border border-[#171614]/12 self-start space-y-5">
                <h2 className="font-serif text-3xl font-light">Order Summary</h2>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-[#171614]/10">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="pt-3 first:pt-0 flex justify-between text-sm">
                      <div>
                        <p className="font-serif text-lg">{product.name}</p>
                        <p className="text-xs text-[#171614]/60">
                          {product.size} × {quantity}
                        </p>
                      </div>
                      <span className="tabular-nums">{formatINR(product.price * quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm pt-4 border-t border-[#171614]/15">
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
                  <div className="flex justify-between text-lg font-medium pt-3 border-t border-[#171614]/15">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" /> VALIDATE DEMO CHECKOUT
                </button>
                <p className="text-[11px] text-center text-[#171614]/60">
                  Demonstration preview only — no real payment is collected.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
