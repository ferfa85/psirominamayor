import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, BulletList, scrollToId } from '../components/PageParts';
import { FaqBlock } from '../components/FaqBlock';
import { ContactSection } from '../components/ContactSection';
import { Link } from '../lib/router';
import { SeoPage as SeoPageData } from '../content/seoPages';
import { findRoute, Crumb } from '../routes';
import { ContactReasonId } from '../types';
import { waUrl } from '../lib/contact';
import { track } from '../lib/analytics';

interface Props { page: SeoPageData; crumbs: Crumb[]; reason: ContactReasonId; onReasonChange: (r: ContactReasonId) => void }

export const SeoPage: React.FC<Props> = ({ page, crumbs, reason, onReasonChange }) => {
  useEffect(() => { track('service_page_view', { page: page.path, service: page.slug }); }, [page]);
  const related = page.related.map((p) => findRoute(p)).filter((r): r is NonNullable<typeof r> => !!r);
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="button" onClick={() => { track('contact_click', { location: page.slug }); scrollToId('contacto'); }}
            className="px-6 py-3.5 rounded-full bg-[#3f2a55] text-white font-semibold text-sm shadow-md hover:bg-[#3E2E4F]">Consultar disponibilidad</button>
          <a href={waUrl(page.reasonId)} target="_blank" rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location: page.slug, service: page.reasonId })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm shadow-md hover:bg-emerald-700">
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Consultar por WhatsApp
          </a>
        </div>
      </PageHero>
      {page.sections.map((s, i) => (
        <Section key={s.title} title={s.title} tone={i % 2 === 0 ? 'light' : 'white'}>
          {s.paragraphs?.map((t) => <p key={t} className="text-base text-[#4a454d] leading-relaxed max-w-3xl">{t}</p>)}
          {s.bullets && <BulletList items={s.bullets} />}
        </Section>
      ))}
      <FaqBlock items={page.faqs} />
      {related.length > 0 && (
        <Section title="También te puede interesar">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <li key={r.path}>
                <Link to={r.path} className="block p-4 rounded-xl bg-white border border-[#ebe6f5] text-sm font-semibold text-[#3f2a55] hover:border-[#645787]/40 hover:shadow-md transition-shadow">
                  {r.crumbs[r.crumbs.length - 1]?.name ?? r.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <ContactSection reason={reason} onReasonChange={onReasonChange} location={page.slug} />
    </>
  );
};
