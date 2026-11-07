import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section } from '../components/PageParts';
import { Link } from '../lib/router';
import { ARTICLE_CATEGORY_LABEL, PUBLISHED_ARTICLES } from '../content/articles';
import { Crumb } from '../routes';

export const ResourcesPage: React.FC<{ crumbs: Crumb[] }> = ({ crumbs }) => (
  <>
    <Breadcrumbs crumbs={crumbs} />
    <PageHero eyebrow="Recursos" title="Materiales para familias" intro="Lecturas psicoeducativas sobre embarazo, puerperio, pareja y crianza de 0 a 5 años." />
    <Section>
      {PUBLISHED_ARTICLES.length === 0 ? (
        <p role="status" className="p-6 rounded-2xl bg-white border border-[#ebe6f5] text-sm text-[#4a454d]">
          Estamos preparando los primeros materiales. Pronto vas a encontrarlos acá.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUBLISHED_ARTICLES.map((a) => (
            <article key={a.slug} className="p-6 rounded-2xl bg-white border border-[#ebe6f5] flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#645787]">{ARTICLE_CATEGORY_LABEL[a.category]}</span>
              <h2 className="font-serif text-xl font-bold text-[#3f2a55]"><Link to={`/recursos/${a.slug}`}>{a.title}</Link></h2>
              <p className="text-sm text-[#4a454d]">{a.description}</p>
              <time dateTime={a.published} className="text-xs text-[#4a454d]">{a.published}</time>
            </article>
          ))}
        </div>
      )}
    </Section>
  </>
);
