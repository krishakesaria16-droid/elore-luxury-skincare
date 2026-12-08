import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

export const BrandStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.story-reveal', {
          y: 36,
          opacity: 0,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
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
    <section
      id="brand-intro"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-[#F7F4EF] text-[#171614]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Asymmetrical Editorial Photograph */}
        <div className="lg:col-span-6 story-reveal">
          <div className="aspect-[4/5] bg-[#E9E1D4] overflow-hidden">
            <EditorialImage
              src={BRAND_IMAGES.editorialRitual}
              alt="Woman applying ÉLORE skincare serum in serene daylight"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000 ease-luxury"
            />
          </div>
        </div>

        {/* Right Editorial Narrative */}
        <div className="lg:col-span-5 lg:col-start-8 space-y-6">
          <p className="story-reveal editorial-label text-[#A18B69]">
            AN ART OF SIMPLICITY
          </p>
          <h2 className="story-reveal font-serif text-4xl sm:text-5xl lg:text-[56px] font-light leading-[1.06]">
            Beauty lies in the rituals we return to.
          </h2>
          <p className="story-reveal text-base text-[#171614]/80 leading-relaxed font-light">
            At ÉLORE, we believe skincare should feel as thoughtful as it is effortless. Every ritual is an opportunity to pause, reconnect and care for yourself.
          </p>
          <div className="story-reveal pt-2">
            <Link
              to="/philosophy"
              className="inline-block editorial-label pb-1 border-b border-[#171614] hover:text-[#A18B69] hover:border-[#A18B69] transition-colors"
            >
              READ OUR PHILOSOPHY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
