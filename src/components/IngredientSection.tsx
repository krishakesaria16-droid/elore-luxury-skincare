import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  {
    name: 'Hyaluronic Acid',
    origin: 'MULTI-WEIGHT HUMECTANT',
    description:
      'Known for its remarkable ability to draw and bind moisture across the surface of the skin, leaving the complexion supple, calm, and softly luminous.',
    image: BRAND_IMAGES.serumBottle,
  },
  {
    name: 'Niacinamide',
    origin: 'VITAMIN B3 DERIVATIVE',
    description:
      'A refined, skin-compatible active prized for supporting an even-looking skin tone, balanced surface oil, and a visibly smoother texture.',
    image: BRAND_IMAGES.cleanserEssence,
  },
  {
    name: 'Squalane',
    origin: 'PLANT-DERIVED LIPID',
    description:
      'A featherlight botanical emollient derived from olives that mirrors natural skin lipids to seal in hydration without heaviness.',
    image: BRAND_IMAGES.goldenElixir,
  },
];

export const IngredientSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.ingredient-card', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 lg:py-32 bg-[#F7F4EF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl mb-14 sm:mb-18">
          <p className="editorial-label text-[#A18B69] mb-3">INGREDIENT SPOTLIGHT</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light">
            Nature, considered.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#171614]/75 font-light leading-relaxed">
            Each ÉLORE formulation pairs familiar, well-studied cosmetic actives with refined botanical carriers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {INGREDIENTS.map((item, idx) => (
            <div key={item.name} className="ingredient-card group">
              <div className="aspect-[4/5] bg-[#E9E1D4] overflow-hidden mb-6">
                <EditorialImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxury"
                />
              </div>
              <div className="flex items-center justify-between border-b border-[#171614]/15 pb-3 mb-3">
                <span className="editorial-label text-[#A18B69]">{item.origin}</span>
                <span className="font-serif text-sm text-[#171614]/50">0{idx + 1}</span>
              </div>
              <h3 className="font-serif text-3xl font-light mb-2">{item.name}</h3>
              <p className="text-sm text-[#171614]/75 font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
