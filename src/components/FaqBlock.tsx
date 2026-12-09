import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data';

export const faqsByIds = (ids: string[]) => ids.map((id) => FAQS.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => !!f);

export const FaqBlock: React.FC<{ ids?: string[]; items?: { question: string; answer: string }[]; title?: string }> = ({ ids = [], items: own, title = 'Preguntas frecuentes' }) => {
  const [open, setOpen] = useState<string | null>(null);
  const items = (own ?? faqsByIds(ids)).map((f, i) => ({ id: 'id' in f ? (f as { id: string }).id : `p${i}`, ...f }));
  return (
    <section className="py-16 md:py-20 bg-white" aria-labelledby="faq-title">
      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-10">
        <h2 id="faq-title" className="font-serif text-2xl sm:text-3xl text-[#3f2a55] font-bold text-center mb-8">{title}</h2>
        <div className="flex flex-col gap-3">
          {items.map((f) => (
            <div key={f.id} className="rounded-2xl border border-[#ebe6f5] bg-[#faf8fd]">
              <h3>
                <button
                  type="button" aria-expanded={open === f.id} aria-controls={`faq-${f.id}`}
                  onClick={() => setOpen(open === f.id ? null : f.id)}
                  className="w-full flex items-center justify-between gap-3 text-left p-4 text-sm font-semibold text-[#3f2a55]"
                >
                  {f.question}
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open === f.id ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </h3>
              {open === f.id && <p id={`faq-${f.id}`} className="px-4 pb-4 text-sm text-[#4a454d] leading-relaxed">{f.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
