import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { formatINR } from '../utils/format';
import { MobileMenu } from './MobileMenu';
import { EditorialImage } from './EditorialImage';

export const Navbar: React.FC = () => {
  const { totalItems, openDrawer, lastAddedProduct } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'shop' | 'collections' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !activeDropdown;

  const filteredProducts = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className={`sticky top-0 z-40 transition-all duration-500 ease-luxury ${
          useTransparent
            ? 'bg-transparent text-[#F7F4EF] border-b border-white/15 -mb-[73px]'
            : 'bg-[#F7F4EF]/95 backdrop-blur-md text-[#171614] border-b border-[#171614]/12'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6">
          {/* Mobile Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.35]" />
            </button>
          </div>

          {/* Left Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Left">
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('shop')}
            >
              <Link
                to="/shop"
                className="editorial-label flex items-center gap-1 py-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
              >
                SHOP
                <ChevronDown className="w-3 h-3 stroke-[1.5]" />
              </Link>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('collections')}
            >
              <Link
                to="/collections"
                className="editorial-label flex items-center gap-1 py-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
              >
                COLLECTIONS
                <ChevronDown className="w-3 h-3 stroke-[1.5]" />
              </Link>
            </div>

            <Link
              to="/philosophy"
              className="editorial-label py-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            >
              OUR PHILOSOPHY
            </Link>
          </nav>

          {/* Center Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-2xl sm:text-[28px] tracking-[0.35em] pl-[0.35em] font-normal hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
          >
            ÉLORE
          </Link>

          {/* Right Utility & Navigation */}
          <div className="flex items-center gap-5 sm:gap-7 shrink-0">
            <Link
              to="/journal"
              className="hidden lg:inline-block editorial-label py-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            >
              JOURNAL
            </Link>

            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 editorial-label hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Search products"
            >
              <Search className="w-4 h-4 stroke-[1.35]" />
              <span className="hidden xl:inline">SEARCH</span>
            </button>

            <button
              onClick={() => setAccountOpen(true)}
              className="hidden sm:flex items-center gap-1.5 editorial-label hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Client Account"
            >
              <User className="w-4 h-4 stroke-[1.35]" />
              <span className="hidden xl:inline">ACCOUNT</span>
            </button>

            <button
              onClick={openDrawer}
              className="flex items-center gap-2 editorial-label hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.35]" />
              <span className="hidden xl:inline">BAG</span>
              <motion.span
                key={totalItems}
                initial={{ scale: 0.75, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] tabular-nums ${
                  useTransparent
                    ? 'bg-[#F7F4EF] text-[#171614]'
                    : 'bg-[#171614] text-[#F7F4EF]'
                }`}
              >
                {totalItems}
              </motion.span>
            </button>
          </div>
        </div>

        {/* Desktop Editorial Dropdown */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block bg-[#F7F4EF] text-[#171614] border-b border-[#171614]/15"
            >
              <div className="max-w-[1440px] mx-auto px-12 py-9 grid grid-cols-12 gap-8">
                {activeDropdown === 'shop' ? (
                  <>
                    <div className="col-span-3 space-y-3">
                      <p className="editorial-label text-[#A18B69]">THE FORMULATIONS</p>
                      <ul className="space-y-2.5 pt-2">
                        {PRODUCTS.map((p) => (
                          <li key={p.id}>
                            <Link
                              to={`/products/${p.slug}`}
                              className="text-sm hover:text-[#A18B69] transition-colors flex justify-between"
                            >
                              <span>{p.name}</span>
                              <span className="text-xs text-[#171614]/55">{p.size}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-3">
                        <Link
                          to="/shop"
                          className="editorial-label underline underline-offset-4 hover:text-[#A18B69]"
                        >
                          VIEW ALL ESSENTIALS
                        </Link>
                      </div>
                    </div>

                    <div className="col-span-9 grid grid-cols-3 gap-6">
                      {PRODUCTS.slice(0, 3).map((product) => (
                        <Link
                          key={product.id}
                          to={`/products/${product.slug}`}
                          className="group block"
                        >
                          <div className="aspect-[4/3] bg-[#E9E1D4] overflow-hidden mb-3">
                            <EditorialImage
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                          <p className="font-serif text-lg">{product.name}</p>
                          <p className="text-xs text-[#171614]/65 tabular-nums">
                            {formatINR(product.price)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-span-3 space-y-3">
                      <p className="editorial-label text-[#A18B69]">CURATIONS</p>
                      <ul className="space-y-3 pt-2">
                        {COLLECTIONS.map((col) => (
                          <li key={col.id}>
                            <Link
                              to={`/collections/${col.slug}`}
                              className="block group"
                            >
                              <p className="font-serif text-xl group-hover:text-[#A18B69] transition-colors">
                                {col.title}
                              </p>
                              <p className="text-xs text-[#171614]/60">{col.description}</p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-9 grid grid-cols-3 gap-6">
                      {COLLECTIONS.map((col) => (
                        <Link
                          key={col.id}
                          to={`/collections/${col.slug}`}
                          className="group block"
                        >
                          <div className="aspect-[4/3] bg-[#E9E1D4] overflow-hidden mb-3">
                            <EditorialImage
                              src={col.image}
                              alt={col.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                          <p className="editorial-label text-[#A18B69]">{col.eyebrow}</p>
                          <p className="font-serif text-lg mt-0.5">{col.title}</p>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Add-to-Bag Subtle Confirmation Banner */}
      <AnimatePresence>
        {lastAddedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-50 bg-[#171614] text-[#F7F4EF] px-5 py-3.5 border border-[#A18B69]/40 shadow-lg flex items-center gap-4"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8C9B7]">
                ADDED TO BAG
              </p>
              <p className="font-serif text-base">{lastAddedProduct.name}</p>
            </div>
            <button
              onClick={openDrawer}
              className="editorial-label text-[#A18B69] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              VIEW
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171614]/55 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#F7F4EF] text-[#171614] p-6 sm:p-8 border border-[#171614]/15"
            >
              <div className="flex items-center justify-between border-b border-[#171614]/20 pb-3">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-4 h-4 text-[#A18B69]" />
                  <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search serums, cleansers, creams..."
                    className="w-full bg-transparent text-sm focus:outline-none placeholder:text-[#171614]/45"
                  />
                </div>
                <button
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 hover:opacity-70 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 max-h-[55vh] overflow-y-auto divide-y divide-[#171614]/10">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(`/products/${p.slug}`);
                      }}
                      className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#E9E1D4]/45 px-2 transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-14 bg-[#E9E1D4] shrink-0 overflow-hidden">
                        <EditorialImage
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-serif text-lg">{p.name}</p>
                        <p className="text-xs text-[#171614]/60">
                          {p.category} · {p.size}
                        </p>
                      </div>
                      <span className="text-sm tabular-nums">{formatINR(p.price)}</span>
                    </button>
                  ))
                ) : (
                  <p className="py-8 text-center text-sm text-[#171614]/60">
                    No formulations matched “{query}”.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Account Demonstration Modal */}
      <AnimatePresence>
        {accountOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171614]/55 backdrop-blur-sm flex items-center justify-center px-4"
            onClick={() => setAccountOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#F7F4EF] text-[#171614] p-8 border border-[#171614]/15"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="editorial-label text-[#A18B69]">CLIENT ATELIER</p>
                <button
                  onClick={() => setAccountOpen(false)}
                  aria-label="Close account modal"
                  className="p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-serif text-3xl font-light mb-3">ÉLORE Circle</h3>
              <p className="text-sm text-[#171614]/75 leading-relaxed mb-6">
                Client accounts and saved skin profiles are scheduled for our upcoming backend release. You may explore the full storefront, build your bag, and preview checkout freely without signing in.
              </p>
              <div className="p-4 bg-[#E9E1D4]/70 border border-[#171614]/10 text-xs space-y-1.5 mb-6">
                <p className="editorial-label text-[#171614]">DEMO PRIVILEGE CODES</p>
                <p>
                  Use <span className="font-semibold">ELORE10</span> (10% off) or{' '}
                  <span className="font-semibold">RITUAL15</span> (15% off) in your Shopping Bag.
                </p>
              </div>
              <button
                onClick={() => {
                  setAccountOpen(false);
                  navigate('/shop');
                }}
                className="w-full py-3.5 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer"
              >
                CONTINUE EXPLORING
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </>
  );
};
