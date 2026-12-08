import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const SAMPLE_REVIEWS = [
  {
    quote:
      '“The Renewal Serum sits effortlessly beneath sunscreen even in Mumbai humidity. My morning routine finally feels calm and deliberate.”',
    author: 'Rhea Kapoor',
    location: 'Mumbai — Sample Client Note',
    product: 'The Renewal Serum',
  },
  {
    quote:
      '“The Golden Elixir has the most refined dry-oil finish. Three drops at night leave my skin rested and soft by morning without heaviness.”',
    author: 'Arjun Malhotra',
    location: 'New Delhi — Sample Client Note',
    product: 'The Golden Elixir',
  },
  {
    quote:
      '“From the weighted amber glass to the gentle Kannauj rosewater essence, every detail feels quietly considered.”',
    author: 'Nandini Krishnan',
    location: 'Bengaluru — Sample Client Note',
    product: 'The Botanical Essence',
  },
];

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? SAMPLE_REVIEWS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SAMPLE_REVIEWS.length - 1 ? 0 : i + 1));

  const current = SAMPLE_REVIEWS[index];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F4EF] border-b border-[#171614]/12">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="editorial-label text-[#A18B69] mb-3">A RITUAL WORTH RETURNING TO</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#171614]/45 mb-10">
          ILLUSTRATIVE SAMPLE TESTIMONIALS — DEMONSTRATION CONTENT
        </p>

        <div className="min-h-[210px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-serif text-2xl sm:text-4xl font-light leading-snug text-[#171614]">
                {current.quote}
              </blockquote>
              <div className="mt-8 space-y-1">
                <p className="editorial-label text-[#171614]">{current.author}</p>
                <p className="text-xs text-[#171614]/60">
                  {current.location} · {current.product}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="p-3 border border-[#171614]/20 hover:border-[#171614] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.25]" />
          </button>
          <div className="flex gap-2">
            {SAMPLE_REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-[2px] transition-all cursor-pointer ${
                  i === index ? 'w-8 bg-[#171614]' : 'w-3 bg-[#171614]/25'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="p-3 border border-[#171614]/20 hover:border-[#171614] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 stroke-[1.25]" />
          </button>
        </div>
      </div>
    </section>
  );
};
