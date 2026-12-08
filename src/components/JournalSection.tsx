import React from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { EditorialImage } from './EditorialImage';

export const JournalSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F4EF]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="editorial-label text-[#A18B69] mb-3">THE ÉLORE JOURNAL</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light">
              Notes on skin & stillness.
            </h2>
          </div>
          <Link
            to="/journal"
            className="editorial-label pb-1 border-b border-[#171614] self-start sm:self-end hover:text-[#A18B69] hover:border-[#A18B69] transition-colors whitespace-nowrap"
          >
            READ ALL ARTICLES
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {ARTICLES.map((article) => (
            <Link key={article.id} to={`/journal/${article.slug}`} className="group block">
              <div className="aspect-[4/3] bg-[#E9E1D4] overflow-hidden mb-5">
                <EditorialImage
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-luxury"
                />
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#A18B69] mb-2">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light group-hover:text-[#A18B69] transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#171614]/75 font-light leading-relaxed">
                {article.excerpt}
              </p>
              <span className="inline-block mt-4 editorial-label underline underline-offset-4 text-[#171614]/80 group-hover:text-[#171614]">
                READ ESSAY
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
