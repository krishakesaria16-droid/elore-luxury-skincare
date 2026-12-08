import React from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { EditorialImage } from '../components/EditorialImage';
import { BRAND_IMAGES } from '../data/assets';

export const Philosophy: React.FC = () => {
  return (
    <PageTransition>
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="editorial-label text-[#A18B69] mb-4">OUR PHILOSOPHY</p>
            <h1 className="font-serif text-5xl sm:text-7xl font-light leading-[1.03]">
              Considered formulations for unhurried rituals.
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
            <div className="lg:col-span-7 aspect-[16/10] bg-[#E9E1D4] overflow-hidden">
              <EditorialImage
                src={BRAND_IMAGES.heroCampaign}
                alt="ÉLORE minimalist glass bottles and warm botanical shadows"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-6 text-base text-[#171614]/80 font-light leading-relaxed">
              <p>
                Born in India for modern climates and conscious living, ÉLORE approaches skincare with architectural restraint. Rather than overwhelming the skin with excessive steps, each formulation is crafted to do its singular role with quiet grace.
              </p>
              <p>
                We house our formulations in weighty, UV-protective amber glass and tactile matte vessels—objects designed to honour your sanctuary as much as your skin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-16 border-y border-[#171614]/15">
            <div>
              <p className="editorial-label text-[#A18B69] mb-3">01 — INTENTION</p>
              <h2 className="font-serif text-3xl font-light mb-3">Purposeful Editing</h2>
              <p className="text-sm text-[#171614]/75 font-light leading-relaxed">
                Six core essentials rather than dozens of redundant bottles. Every texture layers cleanly in humid and dry seasons alike.
              </p>
            </div>
            <div>
              <p className="editorial-label text-[#A18B69] mb-3">02 — CRAFT</p>
              <h2 className="font-serif text-3xl font-light mb-3">Sensorial Elegance</h2>
              <p className="text-sm text-[#171614]/75 font-light leading-relaxed">
                Balanced emulsions, silky serums, and natural Kannauj botanical hydrosols designed to elevate daily self-care.
              </p>
            </div>
            <div>
              <p className="editorial-label text-[#A18B69] mb-3">03 — RITUAL</p>
              <h2 className="font-serif text-3xl font-light mb-3">A Moment to Pause</h2>
              <p className="text-sm text-[#171614]/75 font-light leading-relaxed">
                Three calm minutes morning and night—transforming everyday hygiene into an act of presence.
              </p>
            </div>
          </div>

          <div className="pt-16 text-center">
            <Link
              to="/shop"
              className="inline-block px-9 py-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors"
            >
              EXPLORE THE ESSENTIALS
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
