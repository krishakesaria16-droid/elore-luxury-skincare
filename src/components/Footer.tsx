import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

type PolicyKey = 'privacy' | 'terms' | 'shipping' | null;

const POLICIES: Record<Exclude<PolicyKey, null>, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'ÉLORE respects client privacy. In this frontend demonstration, bag items and privilege codes are stored locally in your browser via localStorage and are never transmitted to third-party servers.',
      'When live e-commerce and Razorpay checkout are connected in a subsequent phase, personal and billing details will be processed exclusively over encrypted connections.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'All prices are listed in Indian Rupees (INR ₹) inclusive of applicable formulation taxes.',
      'All product imagery, descriptions, testimonials, and checkout screens shown in this storefront represent an interactive brand and e-commerce demonstration.',
    ],
  },
  shipping: {
    title: 'Shipping & Returns',
    body: [
      'Orders across India above ₹2,999 qualify for complimentary insured dispatch. Orders below ₹2,999 carry a standard flat shipping fee of ₹199.',
      'Unopened formulations in original sealed amber packaging may be returned within 14 days of delivery.',
    ],
  },
};

export const Footer: React.FC = () => {
  const [policyModal, setPolicyModal] = useState<PolicyKey>(null);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerNote, setFooterNote] = useState('');

  const handleFooterNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(footerEmail.trim())) {
      setFooterNote('Please enter a valid email.');
      return;
    }
    setFooterNote('Noted with gratitude.');
    setFooterEmail('');
  };

  return (
    <>
      <footer className="bg-[#171614] text-[#E9E1D4] pt-16 sm:pt-24 pb-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#E9E1D4]/15">
            {/* Brand Identity */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                to="/"
                className="font-serif text-3xl tracking-[0.35em] font-light text-[#F7F4EF] block"
              >
                ÉLORE
              </Link>
              <p className="editorial-label text-[#A18B69]">THE ART OF SKIN.</p>
              <p className="text-sm text-[#D8C9B7]/80 font-light max-w-xs leading-relaxed">
                A contemporary Indian luxury skincare house dedicated to considered formulations and thoughtful daily rituals.
              </p>
              <p className="text-xs text-[#D8C9B7]/60 pt-2">
                Instagram: @elore.atelier
              </p>
            </div>

            {/* Shop */}
            <div className="lg:col-span-2 space-y-3">
              <p className="editorial-label text-[#A18B69] mb-4">SHOP</p>
              <ul className="space-y-2.5 text-sm font-light text-[#D8C9B7]">
                <li>
                  <Link to="/shop" className="hover:text-[#F7F4EF]">
                    All Formulations
                  </Link>
                </li>
                <li>
                  <Link to="/collections" className="hover:text-[#F7F4EF]">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/products/the-renewal-serum" className="hover:text-[#F7F4EF]">
                    The Renewal Serum
                  </Link>
                </li>
                <li>
                  <Link to="/products/the-barrier-cream" className="hover:text-[#F7F4EF]">
                    The Barrier Cream
                  </Link>
                </li>
                <li>
                  <Link to="/products/the-golden-elixir" className="hover:text-[#F7F4EF]">
                    The Golden Elixir
                  </Link>
                </li>
              </ul>
            </div>

            {/* Client Support */}
            <div className="lg:col-span-3 space-y-3">
              <p className="editorial-label text-[#A18B69] mb-4">HOUSE & SUPPORT</p>
              <ul className="space-y-2.5 text-sm font-light text-[#D8C9B7]">
                <li>
                  <Link to="/philosophy" className="hover:text-[#F7F4EF]">
                    Our Philosophy
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#F7F4EF]">
                    Editorial Journal
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F7F4EF]">
                    Contact Concierge
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setPolicyModal('shipping')}
                    className="hover:text-[#F7F4EF] cursor-pointer"
                  >
                    Shipping & Returns
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setPolicyModal('privacy')}
                    className="hover:text-[#F7F4EF] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setPolicyModal('terms')}
                    className="hover:text-[#F7F4EF] cursor-pointer"
                  >
                    Terms & Conditions
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Footer Newsletter */}
            <div className="lg:col-span-3 space-y-4">
              <p className="editorial-label text-[#A18B69]">CONCIERGE</p>
              <div className="text-sm font-light text-[#D8C9B7] space-y-1">
                <p>concierge@eloreskin.in (Demo)</p>
                <p>Kala Ghoda, Mumbai — Atelier by Appointment</p>
              </div>
              <form onSubmit={handleFooterNewsletter} className="pt-2">
                <label className="editorial-label text-[10px] text-[#D8C9B7]/70 block mb-2">
                  NOTES FROM ÉLORE
                </label>
                <div className="flex border-b border-[#E9E1D4]/30 pb-1.5">
                  <input
                    type="email"
                    value={footerEmail}
                    onChange={(e) => setFooterEmail(e.target.value)}
                    placeholder="Email address"
                    className="bg-transparent text-xs flex-1 focus:outline-none placeholder:text-[#D8C9B7]/40"
                  />
                  <button
                    type="submit"
                    className="editorial-label text-[10px] text-[#A18B69] hover:text-[#F7F4EF] cursor-pointer"
                  >
                    JOIN
                  </button>
                </div>
                {footerNote && <p className="text-[11px] text-[#A18B69] mt-2">{footerNote}</p>}
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#D8C9B7]/60 tracking-[0.12em] uppercase">
            <p>© {new Date().getFullYear()} ÉLORE SKINCARE HOUSE. ALL RIGHTS RESERVED.</p>
            <p>DESIGNED FOR INDIA · INR (₹)</p>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      <AnimatePresence>
        {policyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPolicyModal(null)}
            className="fixed inset-0 z-50 bg-[#171614]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F4EF] text-[#171614] max-w-lg w-full p-8 border border-[#171614]/15"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-serif text-3xl font-light">{POLICIES[policyModal].title}</h3>
                <button
                  onClick={() => setPolicyModal(null)}
                  aria-label="Close modal"
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4 text-sm text-[#171614]/80 font-light leading-relaxed">
                {POLICIES[policyModal].body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
