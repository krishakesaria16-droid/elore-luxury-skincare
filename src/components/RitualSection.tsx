import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { getProductBySlug } from '../data/products';
import { formatINR } from '../utils/format';
import { EditorialImage } from './EditorialImage';

const MORNING_STEPS = [
  { slug: 'the-purity-cleanser', note: 'Lift overnight buildup gently without tightness.' },
  { slug: 'the-botanical-essence', note: 'Drench skin in Kannauj rose hydrosol and humectants.' },
  { slug: 'the-renewal-serum', note: 'Hydrate deeply and refine surface radiance.' },
  { slug: 'the-barrier-cream', note: 'Seal in moisture before broad-spectrum SPF.' },
];

const EVENING_STEPS = [
  { slug: 'the-purity-cleanser', note: 'Wash away urban dust, pollution, and daily wear.' },
  { slug: 'the-botanical-essence', note: 'Calm and rebalance skin prior to night actives.' },
  { slug: 'the-golden-elixir', note: 'Press saffron, bakuchiol, and squalane gently into skin.' },
  { slug: 'the-barrier-cream', note: 'Cushion skin in overnight ceramide comfort.' },
];

export const RitualSection: React.FC = () => {
  const [mode, setMode] = useState<'morning' | 'evening'>('morning');
  const activeSteps = mode === 'morning' ? MORNING_STEPS : EVENING_STEPS;

  return (
    <section
      className={`py-20 sm:py-28 transition-colors duration-700 ease-luxury ${
        mode === 'evening' ? 'bg-[#171614] text-[#F7F4EF]' : 'bg-[#E9E1D4]/60 text-[#171614]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p
              className={`editorial-label mb-3 ${
                mode === 'evening' ? 'text-[#D8C9B7]' : 'text-[#A18B69]'
              }`}
            >
              THE DAILY RITUAL
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light">
              A rhythm for dawn and dusk.
            </h2>
          </div>

          {/* Interactive Morning / Evening Toggle */}
          <div
            className={`inline-flex p-1 border self-start md:self-auto ${
              mode === 'evening' ? 'border-[#F7F4EF]/25' : 'border-[#171614]/20'
            }`}
          >
            <button
              onClick={() => setMode('morning')}
              className={`px-6 py-2.5 editorial-label flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'morning'
                  ? 'bg-[#171614] text-[#F7F4EF]'
                  : 'text-current opacity-65 hover:opacity-100'
              }`}
            >
              <Sun className="w-3.5 h-3.5" /> MORNING
            </button>
            <button
              onClick={() => setMode('evening')}
              className={`px-6 py-2.5 editorial-label flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'evening'
                  ? 'bg-[#F7F4EF] text-[#171614]'
                  : 'text-current opacity-65 hover:opacity-100'
              }`}
            >
              <Moon className="w-3.5 h-3.5" /> EVENING
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {activeSteps.map((step, index) => {
              const product = getProductBySlug(step.slug);
              if (!product) return null;
              return (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className={`group p-5 border flex flex-col justify-between transition-colors ${
                    mode === 'evening'
                      ? 'border-[#F7F4EF]/15 hover:border-[#A18B69]'
                      : 'border-[#171614]/15 bg-[#F7F4EF]/65 hover:border-[#171614]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="editorial-label text-[#A18B69]">STEP 0{index + 1}</span>
                      <span className="text-xs opacity-60">{product.size}</span>
                    </div>
                    <div className="aspect-[4/3] bg-[#D8C9B7]/30 overflow-hidden mb-5">
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <h3 className="font-serif text-2xl font-light mb-2">{product.name}</h3>
                    <p className="text-xs opacity-75 leading-relaxed mb-4">{step.note}</p>
                  </div>

                  <div className="pt-3 border-t border-current/10 flex items-center justify-between text-xs">
                    <span className="tabular-nums">{formatINR(product.price)}</span>
                    <span className="inline-flex items-center gap-1 editorial-label group-hover:translate-x-1 transition-transform">
                      VIEW <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
