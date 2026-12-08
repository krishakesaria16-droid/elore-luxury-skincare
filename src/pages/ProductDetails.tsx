import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { PageTransition } from '../components/PageTransition';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = slug ? getProductBySlug(slug) : undefined;
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'ingredients' | 'usage' | 'skin' | null>(
    'ingredients'
  );

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <PageTransition>
        <div className="py-32 text-center px-4">
          <h1 className="font-serif text-4xl mb-4">Formulation Not Found</h1>
          <Link to="/shop" className="editorial-label underline underline-offset-4">
            RETURN TO SHOP
          </Link>
        </div>
      </PageTransition>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    navigate('/checkout');
  };

  return (
    <PageTransition>
      <section className="py-12 sm:py-20 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav className="mb-8 text-[11px] uppercase tracking-[0.2em] text-[#171614]/55 flex items-center gap-2">
            <Link to="/shop" className="hover:text-[#171614]">
              SHOP
            </Link>
            <span>/</span>
            <span>{product.category}</span>
            <span>/</span>
            <span className="text-[#171614]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-[4/5] bg-[#E9E1D4] overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={product.images[activeImageIdx]}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full"
                  >
                    <EditorialImage
                      src={product.images[activeImageIdx]}
                      alt={`${product.name} view ${activeImageIdx + 1}`}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {product.images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    onClick={() => setActiveImageIdx(i)}
                    className={`aspect-[4/3] bg-[#E9E1D4] overflow-hidden border transition-all cursor-pointer ${
                      activeImageIdx === i
                        ? 'border-[#171614]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <EditorialImage
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-6">
              <div className="border-b border-[#171614]/15 pb-6">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A18B69] mb-2">
                  <span>{product.category}</span>
                  <span>{product.stockStatus}</span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl font-light">{product.name}</h1>
                <p className="mt-1.5 text-sm text-[#171614]/65">{product.subtitle}</p>
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="text-2xl font-normal tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#171614]/55">
                    {product.size} · Inclusive of all taxes
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#171614]/80 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Benefits List */}
              <ul className="space-y-2 text-sm text-[#171614]/80 font-light">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="text-[#A18B69] mt-0.5">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Quantity & Purchase Actions */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="editorial-label text-[#171614]/65">QUANTITY</span>
                  <div className="inline-flex items-center border border-[#171614]/25">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3.5 py-2.5 hover:bg-[#E9E1D4] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-sm tabular-nums">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="px-3.5 py-2.5 hover:bg-[#E9E1D4] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => addToCart(product, quantity, true)}
                    className="py-4 px-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    ADD TO BAG — {formatINR(product.price * quantity)}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="py-4 px-4 border border-[#171614] editorial-label hover:bg-[#E9E1D4] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    BUY NOW
                  </button>
                </div>
              </div>

              {/* Expandable Accordions */}
              <div className="pt-4 border-t border-[#171614]/15 divide-y divide-[#171614]/15">
                {/* Ingredients */}
                <div>
                  <button
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'ingredients' ? null : 'ingredients')
                    }
                    className="w-full py-4 flex items-center justify-between editorial-label text-left cursor-pointer"
                  >
                    <span>KEY ACTIVES & FULL INGREDIENTS</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === 'ingredients' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'ingredients' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 space-y-3 text-sm font-light text-[#171614]/80">
                          {product.keyActives.map((act) => (
                            <p key={act.name}>
                              <strong className="font-medium text-[#171614]">{act.name}:</strong>{' '}
                              {act.role}
                            </p>
                          ))}
                          <p className="text-xs text-[#171614]/60 pt-2">
                            Full INCI: {product.ingredients.join(', ')}.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* How to Use */}
                <div>
                  <button
                    onClick={() => setOpenAccordion(openAccordion === 'usage' ? null : 'usage')}
                    className="w-full py-4 flex items-center justify-between editorial-label text-left cursor-pointer"
                  >
                    <span>HOW TO USE</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === 'usage' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'usage' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm font-light text-[#171614]/80 leading-relaxed">
                          {product.usage}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Skin Types */}
                <div>
                  <button
                    onClick={() => setOpenAccordion(openAccordion === 'skin' ? null : 'skin')}
                    className="w-full py-4 flex items-center justify-between editorial-label text-left cursor-pointer"
                  >
                    <span>SUITABLE SKIN TYPES</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === 'skin' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === 'skin' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm font-light text-[#171614]/80">
                          {product.skinTypes.join(' · ')}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Related Formulations */}
          <div className="mt-24 pt-16 border-t border-[#171614]/15">
            <p className="editorial-label text-[#A18B69] mb-2">PAIR WITH</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light mb-10">
              Complementary Formulations
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-7">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
