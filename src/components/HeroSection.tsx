import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.1 },
          { scale: 1, duration: 2.0, ease: 'power3.out' }
        );

        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.35,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const scrollToNext = () => {
    const next = document.getElementById('brand-intro');
    next?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-[96vh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#171614] text-[#F7F4EF]"
    >
      {/* Background Campaign Photography */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <EditorialImage
          src={BRAND_IMAGES.heroCampaign}
          alt="ÉLORE amber glass dropper bottle resting on sculpted stone in warm sunlight"
          priority
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/85 via-[#171614]/35 to-[#171614]/45" />
      </div>

      {/* Editorial Copy */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
      >
        <div className="max-w-2xl">
          <p className="hero-stagger editorial-label text-[#D8C9B7] mb-5">
            THE ÉLORE COLLECTION
          </p>
          <h1 className="hero-stagger font-serif text-5xl sm:text-7xl lg:text-[84px] font-light leading-[0.96] tracking-tight">
            Your skin.
            <br />
            Your ritual.
            <br />
            <span className="italic font-light text-[#E9E1D4]">Your moment.</span>
          </h1>
          <p className="hero-stagger mt-6 text-base sm:text-lg text-[#E9E1D4]/90 font-light max-w-md leading-relaxed">
            Discover a more considered approach to everyday skincare.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => navigate('/shop')}
              className="px-8 py-4 bg-[#F7F4EF] text-[#171614] editorial-label hover:bg-[#E9E1D4] transition-colors"
            >
              EXPLORE THE COLLECTION
            </MagneticButton>
            <MagneticButton
              onClick={() => navigate('/philosophy')}
              className="px-8 py-4 border border-[#F7F4EF]/65 text-[#F7F4EF] editorial-label hover:bg-[#F7F4EF]/10 transition-colors"
            >
              DISCOVER ÉLORE
            </MagneticButton>
          </div>
        </div>

        <button
          onClick={scrollToNext}
          aria-label="Scroll to brand introduction"
          className="hero-stagger hidden sm:inline-flex items-center gap-3 editorial-label text-[#D8C9B7] hover:text-[#F7F4EF] transition-colors self-start lg:self-end cursor-pointer"
        >
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown className="w-4 h-4 stroke-[1.25] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
