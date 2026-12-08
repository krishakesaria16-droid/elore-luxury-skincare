import React, { useState } from 'react';
import { PageTransition } from '../components/PageTransition';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setStatus('Please complete all fields with a valid email.');
      return;
    }
    setStatus('Thank you. Your inquiry has been noted for our Client Concierge (demo preview).');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <PageTransition>
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="editorial-label text-[#A18B69]">CLIENT CONCIERGE</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light">Speak with ÉLORE</h1>
            <p className="text-base text-[#171614]/75 font-light leading-relaxed">
              For guidance on layering rituals, formulation inquiries, or press correspondence across India.
            </p>
            <div className="pt-4 space-y-3 text-sm text-[#171614]/80 border-t border-[#171614]/15">
              <p>
                <strong>Email:</strong> concierge@eloreskin.in (Demonstration)
              </p>
              <p>
                <strong>Atelier:</strong> Kala Ghoda, Fort, Mumbai 400001
              </p>
              <p>
                <strong>Hours:</strong> Monday – Saturday, 10:00 AM – 6:30 PM IST
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-6 lg:col-start-7 space-y-5">
            <div>
              <label className="editorial-label block mb-2">NAME</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border border-[#171614]/25 px-4 py-3 text-sm focus:outline-none focus:border-[#171614]"
              />
            </div>
            <div>
              <label className="editorial-label block mb-2">EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-[#171614]/25 px-4 py-3 text-sm focus:outline-none focus:border-[#171614]"
              />
            </div>
            <div>
              <label className="editorial-label block mb-2">MESSAGE</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-transparent border border-[#171614]/25 px-4 py-3 text-sm focus:outline-none focus:border-[#171614]"
              />
            </div>
            <button
              type="submit"
              className="px-9 py-4 bg-[#171614] text-[#F7F4EF] editorial-label hover:bg-[#2c2a26] transition-colors cursor-pointer"
            >
              SEND INQUIRY
            </button>
            {status && <p className="text-xs text-[#A18B69] pt-2">{status}</p>}
          </form>
        </div>
      </section>
    </PageTransition>
  );
};
