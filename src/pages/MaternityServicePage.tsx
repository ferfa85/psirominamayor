import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, BulletList, scrollToId } from '../components/PageParts';
import { FaqBlock } from '../components/FaqBlock';
import { ContactSection } from '../components/ContactSection';
import { MaternityService } from '../content/maternity';
import { Crumb } from '../routes';
import { ContactReasonId } from '../types';
import { waUrl } from '../lib/contact';
import { track } from '../lib/analytics';

interface Props { service: MaternityService; crumbs: Crumb[]; reason: ContactReasonId; onReasonChange: (r: ContactReasonId) => void }

export const MaternityServicePage: React.FC<Props> = ({ service, crumbs, reason, onReasonChange }) => {
  useEffect(() => { track('service_page_view', { page: service.path, service: service.slug }); }, [service]);
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <PageHero eyebrow="Maternidad, Crianza y Vínculos" title={service.title} intro={service.intro}>
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="button" onClick={() => { track('contact_click', { location: service.slug }); scrollToId('contacto'); }}
            className="px-6 py-3.5 rounded-full bg-[#3f2a55] text-white font-semibold text-sm shadow-md hover:bg-[#3E2E4F]">Consultar disponibilidad</button>
          <a href={waUrl(service.reasonId)} target="_blank" rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location: service.slug, service: service.reasonId })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm shadow-md hover:bg-emerald-700">
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Consultar por WhatsApp
          </a>
        </div>
      </PageHero>
      <Section title="A quién está dirigido"><BulletList items={service.audience} /></Section>
      <Section title="Temas que podemos trabajar" tone="white"><BulletList items={service.topics} /></Section>
      <Section title="Situaciones que pueden motivar la consulta"><BulletList items={service.situations} /></Section>
      <Section title="Cómo se desarrolla el acompañamiento" tone="white">
        <ol className="flex flex-col gap-3 list-decimal list-inside text-sm text-[#4a454d] leading-relaxed">
          {service.process.map((p) => <li key={p}>{p}</li>)}
        </ol>
        {service.notice && <p className="p-4 rounded-xl bg-[#f3eef9] border border-[#ebe6f5] text-sm text-[#4a454d] leading-relaxed">{service.notice}</p>}
      </Section>
      <Section title="Modalidades"><BulletList items={service.modalities} /></Section>
      <FaqBlock ids={service.faqIds} />
      <ContactSection reason={reason} onReasonChange={onReasonChange} location={service.slug} />
    </>
  );
};
