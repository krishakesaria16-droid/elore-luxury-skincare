import React from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ARTICLES } from '../data/articles';
import { EditorialImage } from '../components/EditorialImage';

export const Journal: React.FC = () => {
  return (
    <PageTransition>
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-16">
            <p className="editorial-label text-[#A18B69] mb-3">EDITORIAL</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light">The ÉLORE Journal</h1>
            <p className="mt-4 text-base text-[#171614]/75 font-light">
              Essays on mindful routines, hydration, and understated living.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ARTICLES.map((article) => (
              <Link key={article.id} to={`/journal/${article.slug}`} className="group block">
                <div className="aspect-[4/5] bg-[#E9E1D4] overflow-hidden mb-5">
                  <EditorialImage
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A18B69] mb-2">
                  {article.category} · {article.readTime}
                </p>
                <h2 className="font-serif text-3xl font-light group-hover:text-[#A18B69] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm text-[#171614]/75 font-light leading-relaxed">
                  {article.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
