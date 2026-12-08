import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

export const ProductGrid: React.FC = () => {
  const gridRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.product-card', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 78%',
          },
        });
      });
    }, gridRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={gridRef} className="py-20 sm:py-28 bg-[#E9E1D4]/45 border-y border-[#171614]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="editorial-label text-[#A18B69] mb-3">CURATED FORMULATIONS</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light">
              The ÉLORE Essentials
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171614]/75 font-light">
              Thoughtfully selected. Beautifully presented.
            </p>
          </div>
          <Link
            to="/shop"
            className="editorial-label pb-1 border-b border-[#171614] self-start sm:self-end hover:text-[#A18B69] hover:border-[#A18B69] transition-colors whitespace-nowrap"
          >
            SHOP ALL FORMULATIONS
          </Link>
        </div>

        {/* 2 columns on mobile, 3 on tablet/desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
