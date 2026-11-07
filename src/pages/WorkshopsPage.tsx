import React, { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, scrollToId } from '../components/PageParts';
import { ContactSection } from '../components/ContactSection';
import { WORKSHOPS, WORKSHOP_STATUS_LABEL, WorkshopStatus } from '../content/workshops';
import { Crumb } from '../routes';
import { ContactReasonId } from '../types';
import { track } from '../lib/analytics';

const STATUS_STYLE: Record<WorkshopStatus, string> = {
  proximamente: 'bg-[#ebe6f5] text-[#3f2a55]',
  'inscripcion-abierta': 'bg-emerald-100 text-emerald-800',
  'cupos-completos': 'bg-amber-100 text-amber-800',
  finalizado: 'bg-[#efedf2] text-[#4a454d]',
};

interface Props { crumbs: Crumb[]; reason: ContactReasonId; onReasonChange: (r: ContactReasonId) => void }

export const WorkshopsPage: React.FC<Props> = ({ crumbs, reason, onReasonChange }) => {
  const [prefill, setPrefill] = useState<string | undefined>();
  const consult = (title: string, enroll: boolean) => {
    track('taller_consulta', { location: 'talleres' });
    onReasonChange('talleres');
    setPrefill(`${enroll ? 'Inscripción' : 'Consulta'} al taller: ${title}`);
    scrollToId('contacto');
  };
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <PageHero eyebrow="Maternidad, Crianza y Vínculos" title="Talleres y encuentros"
        intro="Espacios grupales psicoeducativos para informarse, conversar y compartir experiencias. Las propuestas están sujetas a confirmación y no reemplazan la psicoterapia." />
      <Section>
        {WORKSHOPS.length === 0 ? (
          <p role="status" className="p-6 rounded-2xl bg-white border border-[#ebe6f5] text-sm text-[#4a454d]">
            Por ahora no hay encuentros programados. Podés consultar para enterarte de las próximas propuestas.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WORKSHOPS.map((w) => (
              <article key={w.id} className="p-6 rounded-2xl bg-white border border-[#ebe6f5] shadow-xs flex flex-col gap-3">
                <span className={`self-start px-2.5 py-0.5 rounded-full text-[11px] font-bold ${STATUS_STYLE[w.status]}`}>{WORKSHOP_STATUS_LABEL[w.status]}</span>
                <h2 className="font-serif text-xl font-bold text-[#3f2a55]">{w.title}</h2>
                <p className="text-sm text-[#4a454d] leading-relaxed">{w.summary}</p>
                <dl className="grid grid-cols-2 gap-2 text-xs text-[#4a454d]">
                  <div className="col-span-2"><dt className="font-semibold text-[#3f2a55]">Dirigido a</dt><dd>{w.audience}</dd></div>
                  <div><dt className="font-semibold text-[#3f2a55]">Modalidad</dt><dd>{w.modality ?? 'A confirmar'}</dd></div>
                  <div><dt className="font-semibold text-[#3f2a55]">Duración</dt><dd>{w.duration ?? 'A confirmar'}</dd></div>
                  <div><dt className="font-semibold text-[#3f2a55]">Fecha</dt><dd>{w.date ?? 'A confirmar'}</dd></div>
                  <div><dt className="font-semibold text-[#3f2a55]">Cupos</dt><dd>{w.quota ?? 'A confirmar'}</dd></div>
                </dl>
                {w.status !== 'finalizado' && w.status !== 'cupos-completos' && (
                  <button type="button" onClick={() => consult(w.title, w.status === 'inscripcion-abierta')}
                    className="mt-auto self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3f2a55] text-white text-xs font-semibold">
                    <CalendarDays className="w-4 h-4" aria-hidden="true" />
                    {w.status === 'inscripcion-abierta' ? 'Inscribirme' : 'Consultar por este taller'}
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </Section>
      <ContactSection reason={reason} onReasonChange={onReasonChange} prefill={prefill} location="talleres" />
    </>
  );
};
