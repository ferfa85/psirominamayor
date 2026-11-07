import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, BulletList } from '../components/PageParts';
import { ContactSection } from '../components/ContactSection';
import { INSTITUTIONAL as I } from '../content/institutional';
import { PUBLIC_PROFESSIONALS } from '../content/professionals';
import { Crumb } from '../routes';
import { ContactReasonId } from '../types';

interface Props { crumbs: Crumb[]; reason: ContactReasonId; onReasonChange: (r: ContactReasonId) => void }

export const InstitutionalPage: React.FC<Props> = ({ crumbs, reason, onReasonChange }) => (
  <>
    <Breadcrumbs crumbs={crumbs} />
    <PageHero eyebrow="Colaboración" title={I.title} intro={I.intro} />
    <Section title="Presentación profesional">
      <p className="text-base text-[#4a454d] leading-relaxed max-w-3xl">
        Soy Romina Natalia Mayor, psicóloga graduada de la UBA (2014, M.N. 62.507), con enfoque sistémico relacional y más de diez años de experiencia clínica.
      </p>
    </Section>
    <Section title="Para quiénes" tone="white"><BulletList items={I.audiences} /></Section>
    <Section title="Áreas de trabajo"><BulletList items={I.areas} /></Section>
    <Section title="Talleres posibles" tone="white"><BulletList items={I.workshops} /></Section>
    <Section title="Modalidades de colaboración">
      <BulletList items={I.collaboration} />
      <p className="p-4 rounded-xl bg-[#f3eef9] border border-[#ebe6f5] text-sm text-[#4a454d]">{I.notice}</p>
    </Section>
    {PUBLIC_PROFESSIONALS.length > 0 && (
      <Section title="Profesionales" tone="white">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PUBLIC_PROFESSIONALS.map((p) => (
            <article key={p.id} className="p-5 rounded-2xl bg-white border border-[#ebe6f5]"><h3 className="font-bold text-[#3f2a55]">{p.name}</h3><p className="text-xs text-[#645787]">{p.role}</p><p className="text-sm text-[#4a454d] mt-2">{p.bio}</p></article>
          ))}
        </div>
      </Section>
    )}
    <ContactSection reason={reason} onReasonChange={onReasonChange} location="institucional" />
  </>
);
