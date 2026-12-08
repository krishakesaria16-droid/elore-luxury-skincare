import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { getArticleBySlug } from '../data/articles';
import { EditorialImage } from '../components/EditorialImage';

export const JournalDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <PageTransition>
        <div className="py-32 text-center px-4">
          <h1 className="font-serif text-4xl mb-4">Article Not Found</h1>
          <Link to="/journal" className="editorial-label underline underline-offset-4">
            BACK TO JOURNAL
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <article className="py-14 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link to="/journal" className="editorial-label text-[#A18B69] hover:text-[#171614]">
            ← BACK TO JOURNAL
          </Link>

          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#A18B69]">
            {article.category} · {article.date} · {article.readTime}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-light leading-[1.06]">
            {article.title}
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#171614]/60">
            By {article.author}
          </p>

          <div className="mt-10 aspect-[16/10] bg-[#E9E1D4] overflow-hidden">
            <EditorialImage
              src={article.coverImage}
              alt={article.title}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-12 space-y-6 text-base sm:text-lg text-[#171614]/85 font-light leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </PageTransition>
  );
};
