import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_IMAGES } from '../data/assets';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const EditorialCampaign: React.FC = () => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[76vh] flex items-center overflow-hidden bg-[#171614] text-[#F7F4EF]"
    >
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        <EditorialImage
          src={BRAND_IMAGES.heroCampaign}
          alt="ÉLORE amber glass formulations in soft interior light"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#171614]/60" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-24">
        <div className="max-w-xl">
          <p className="editorial-label text-[#D8C9B7] mb-4">HOUSE MANIFESTO</p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.02]">
            Less, but <span className="italic">exceptional.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#E9E1D4]/90 font-light leading-relaxed">
            An approach to skincare shaped by intention, simplicity and the beauty of everyday rituals.
          </p>
          <div className="mt-9">
            <MagneticButton
              onClick={() => navigate('/philosophy')}
              className="px-8 py-4 bg-[#F7F4EF] text-[#171614] editorial-label hover:bg-[#E9E1D4] transition-colors"
            >
              EXPLORE OUR PHILOSOPHY
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};
