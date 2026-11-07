import React from 'react';
import { MessageCircle, Users, MapPin, Video } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, BulletList, scrollToId } from '../components/PageParts';
import { FaqBlock } from '../components/FaqBlock';
import { ContactSection } from '../components/ContactSection';
import { ContinuingEducation } from '../components/ContinuingEducation';
import { Link } from '../lib/router';
import { MATERNITY_BASE, MATERNITY_LANDING as L, MATERNITY_SERVICES } from '../content/maternity';
import { Crumb } from '../routes';
import { ContactReasonId } from '../types';
import { waUrl } from '../lib/contact';
import { track } from '../lib/analytics';

interface Props { crumbs: Crumb[]; reason: ContactReasonId; onReasonChange: (r: ContactReasonId) => void }

export const MaternityLanding: React.FC<Props> = ({ crumbs, reason, onReasonChange }) => (
  <>
    <Breadcrumbs crumbs={crumbs} />
    <PageHero eyebrow="Maternidad, Crianza y Vínculos" title={L.heroTitle} intro={L.heroSubtitle}>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="button" onClick={() => { track('contact_click', { location: 'maternidad' }); scrollToId('contacto'); }}
          className="px-6 py-3.5 rounded-full bg-[#3f2a55] text-white font-semibold text-sm shadow-md hover:bg-[#3E2E4F]">{L.heroCta}</button>
        <a href={waUrl('general')} target="_blank" rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { location: 'maternidad' })}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm shadow-md hover:bg-emerald-700">
          <MessageCircle className="w-5 h-5" aria-hidden="true" /> Consultar por WhatsApp
        </a>
      </div>
    </PageHero>

    <Section>
      <div className="flex flex-col gap-4 max-w-3xl">
        {L.intro.map((p) => <p key={p} className="text-base text-[#4a454d] leading-relaxed">{p}</p>)}
      </div>
    </Section>

    <Section title="A quiénes está dirigido" tone="white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {L.audiences.map((a) => (
          <div key={a} className="p-5 rounded-2xl bg-[#f3eef9] border border-[#ebe6f5] flex items-center gap-3">
            <Users className="w-5 h-5 text-[#645787] shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#3f2a55]">{a}</span>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Servicios">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MATERNITY_SERVICES.map((s) => (
          <article key={s.slug} className="p-6 rounded-2xl bg-white border border-[#ebe6f5] shadow-xs flex flex-col gap-3">
            <h3 className="font-serif text-xl font-bold text-[#3f2a55]">{s.navLabel}</h3>
            <p className="text-sm text-[#4a454d] leading-relaxed">{s.cardIntro}</p>
            <ul className="flex flex-wrap gap-1.5">
              {s.topics.slice(0, 3).map((t) => <li key={t} className="px-2.5 py-1 rounded-full bg-[#ebe6f5] text-[11px] text-[#3f2a55]">{t.replace(/\.$/, '')}</li>)}
            </ul>
            <Link to={s.path} className="mt-auto text-sm font-semibold text-[#645787] hover:underline">Conocer más sobre {s.navLabel.toLowerCase()} →</Link>
          </article>
        ))}
      </div>
    </Section>

    <Section title="Talleres y encuentros" tone="white">
      <p className="text-base text-[#4a454d] leading-relaxed max-w-3xl">{L.workshopsIntro}</p>
      <Link to={`${MATERNITY_BASE}/talleres`} className="self-start px-6 py-3 rounded-full bg-[#3f2a55] text-white font-semibold text-sm">Ver talleres y encuentros</Link>
    </Section>

    <Section title="Acerca de Romina">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {L.about.map((t) => <li key={t} className="p-4 rounded-xl bg-white border border-[#ebe6f5] text-sm text-[#4a454d]">{t}</li>)}
      </ul>
      <ContinuingEducation />
      <p className="text-sm text-[#4a454d]">Lic. Romina Natalia Mayor · Psicóloga UBA · M.N. 62.507</p>
    </Section>

    <Section title="Modalidades" tone="white">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {L.modalities.map((m, i) => (
          <div key={m.title} className="p-5 rounded-2xl bg-[#f3eef9] border border-[#ebe6f5] flex gap-3">
            {i === 0 ? <MapPin className="w-5 h-5 text-[#645787] shrink-0" aria-hidden="true" /> : <Video className="w-5 h-5 text-[#645787] shrink-0" aria-hidden="true" />}
            <div><h3 className="text-sm font-bold text-[#3f2a55]">{m.title}</h3><p className="text-sm text-[#4a454d]">{m.text}</p></div>
          </div>
        ))}
      </div>
    </Section>

    <FaqBlock ids={L.faqIds} />
    <ContactSection reason={reason} onReasonChange={onReasonChange} location="maternidad" />
  </>
);
