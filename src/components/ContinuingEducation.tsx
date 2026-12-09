import React from 'react';
import { GraduationCap, ExternalLink } from 'lucide-react';
import { CONTINUING_EDUCATION, FORMATION_DISCLAIMER, FORMATION_STATUS_LABEL } from '../content/formation';

export const ContinuingEducation: React.FC = () => (
  <div className="rounded-2xl bg-white border border-[#ebe6f5] p-5 sm:p-6 flex flex-col gap-4" id="formacion-continua">
    <h3 className="font-serif text-xl font-bold text-[#3f2a55] flex items-center gap-2">
      <GraduationCap className="w-5 h-5 text-[#C29B38]" aria-hidden="true" /> Formación continua
    </h3>
    {CONTINUING_EDUCATION.map((f) => (
      <div key={f.id} className="flex flex-col gap-2">
        {f.logo && <img src={f.logo} alt={`Logo de ${f.institution.split(' · ')[0]}`} width={64} height={52} loading="lazy" decoding="async" className="h-[52px] w-16 object-contain mix-blend-multiply" />}
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#ebe6f5] text-[#3f2a55] text-[11px] font-bold">{FORMATION_STATUS_LABEL[f.status]}</span>
          <span className="text-xs text-[#4a454d]">{f.institution}</span>
        </div>
        <p className="text-sm font-semibold text-[#3f2a55]">{f.title}</p>
        <p className="text-xs text-[#4a454d]">Ejes: {f.axes.join(', ').toLowerCase()}.</p>
        <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#645787] hover:underline">
          Ver programa institucional <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
        {f.status !== 'acreditada' && <p className="text-[11px] text-[#4a454d]/90">{FORMATION_DISCLAIMER}</p>}
      </div>
    ))}
  </div>
);
