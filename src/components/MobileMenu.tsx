import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

const LINKS = [
  { label: 'Shop All', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our Philosophy', to: '/philosophy' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact Concierge', to: '/contact' },
  { label: 'Shopping Bag', to: '/cart' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenSearch }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-4%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-4%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#F7F4EF] text-[#171614] flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-[#171614]/15 pb-5">
            <span className="font-serif text-2xl tracking-[0.3em] uppercase">ÉLORE</span>
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 text-[#171614] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.25]" />
            </button>
          </div>

          <nav className="my-auto flex flex-col space-y-5" aria-label="Mobile Navigation">
            {LINKS.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="font-serif text-3xl sm:text-4xl font-light tracking-wide hover:text-[#A18B69] transition-colors block"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <button
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="text-left editorial-label pt-4 text-[#A18B69] hover:text-[#171614] transition-colors cursor-pointer"
            >
              SEARCH FORMULATIONS
            </button>
          </nav>

          <div className="border-t border-[#171614]/15 pt-5 flex items-center justify-between text-xs text-[#171614]/70">
            <span className="uppercase tracking-[0.2em]">THE ART OF SKIN</span>
            <span>INR (₹) · INDIA</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
