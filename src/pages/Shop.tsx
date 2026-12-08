import React, { useMemo, useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

const CATEGORIES = [
  'All',
  'Serums',
  'Moisturisers',
  'Cleansers',
  'Essences',
  'Eye Care',
  'Facial Oils',
] as const;

export const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <PageTransition>
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="editorial-label text-[#A18B69] mb-3">THE FORMULATIONS</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light">Shop All Essentials</h1>
            <p className="mt-4 text-sm sm:text-base text-[#171614]/75 font-light leading-relaxed">
              Six intentional formulations conceived for calm, resilient skin in every season.
            </p>
          </div>

          {/* Filter & Sort Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-10 border-b border-[#171614]/15">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 editorial-label transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#171614] text-[#F7F4EF]'
                      : 'border border-[#171614]/15 hover:border-[#171614]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
              <label htmlFor="sort-select" className="editorial-label text-[#171614]/60">
                SORT
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent border border-[#171614]/20 px-3 py-2 text-xs focus:outline-none cursor-pointer"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
