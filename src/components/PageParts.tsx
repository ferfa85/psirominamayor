import React from 'react';

export const PageHero: React.FC<{ eyebrow?: string; title: string; intro?: React.ReactNode; children?: React.ReactNode }> = ({ eyebrow, title, intro, children }) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-[#ebe6f5]/50 via-[#faf8fd] to-[#f3eef9]/30 py-12 md:py-20">
    <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-10 flex flex-col gap-5">
      {eyebrow && <span className="text-xs uppercase font-bold tracking-wider text-[#645787]">{eyebrow}</span>}
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl lg:leading-[1.18] text-[#3f2a55] font-bold tracking-tight">{title}</h1>
      {intro && <div className="text-base sm:text-lg text-[#4a454d] leading-relaxed max-w-2xl">{intro}</div>}
      {children}
    </div>
  </section>
);

export const Section: React.FC<{ title?: string; id?: string; tone?: 'light' | 'white'; children: React.ReactNode }> = ({ title, id, tone = 'light', children }) => (
  <section id={id} className={`py-14 md:py-20 ${tone === 'white' ? 'bg-white' : 'bg-[#faf8fd]'}`}>
    <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-10 flex flex-col gap-6">
      {title && <h2 className="font-serif text-2xl sm:text-3xl text-[#3f2a55] font-bold">{title}</h2>}
      {children}
    </div>
  </section>
);

export const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {items.map((t) => (
      <li key={t} className="p-4 rounded-xl bg-white border border-[#ebe6f5] text-sm text-[#4a454d] leading-relaxed">{t}</li>
    ))}
  </ul>
);

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
};
