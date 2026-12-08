import React from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { COLLECTIONS } from '../data/collections';
import { EditorialImage } from '../components/EditorialImage';

export const Collections: React.FC = () => {
  return (
    <PageTransition>
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="editorial-label text-[#A18B69] mb-3">CURATED EDITS</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light">Collections</h1>
            <p className="mt-4 text-sm sm:text-base text-[#171614]/75 font-light leading-relaxed">
              Thoughtful pairings composed for morning clarity, sustained hydration, and evening restoration.
            </p>
          </div>

          <div className="space-y-16">
            {COLLECTIONS.map((col, idx) => (
              <div
                key={col.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-16 border-b border-[#171614]/12 last:border-b-0"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Link
                    to={`/collections/${col.slug}`}
                    className="block aspect-[16/10] bg-[#E9E1D4] overflow-hidden group"
                  >
                    <EditorialImage
                      src={col.image}
                      alt={col.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxury"
                    />
                  </Link>
                </div>

                <div className={`lg:col-span-5 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="editorial-label text-[#A18B69]">{col.eyebrow}</p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-light">{col.title}</h2>
                  <p className="text-sm sm:text-base text-[#171614]/75 font-light leading-relaxed">
                    {col.longDescription}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={`/collections/${col.slug}`}
                      className="inline-block px-7 py-3.5 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors"
                    >
                      EXPLORE COLLECTION
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
