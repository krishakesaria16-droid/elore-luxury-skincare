import React, { useState } from 'react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus({ ok: false, msg: 'Please enter a valid email address.' });
      return;
    }
    setStatus({
      ok: true,
      msg: 'Thank you. Your email has been noted for ÉLORE dispatches (demo confirmation).',
    });
    setEmail('');
  };

  return (
    <section className="py-20 sm:py-28 bg-[#E9E1D4] border-t border-[#171614]/12">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
        <p className="editorial-label text-[#A18B69] mb-3">PRIVATE DISPATCH</p>
        <h2 className="font-serif text-4xl sm:text-5xl font-light">
          An invitation to slow down.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#171614]/75 font-light leading-relaxed">
          Discover thoughtful skincare, new collections and notes from the world of ÉLORE.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="flex-1 bg-[#F7F4EF] border border-[#171614]/20 px-4 py-3.5 text-sm focus:outline-none focus:border-[#171614]"
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer whitespace-nowrap"
          >
            SUBSCRIBE
          </button>
        </form>

        {status && (
          <p
            className={`mt-4 text-xs ${
              status.ok ? 'text-[#171614]' : 'text-[#8c3d3d]'
            }`}
          >
            {status.msg}
          </p>
        )}
      </div>
    </section>
  );
};
