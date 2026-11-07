import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section } from '../components/PageParts';
import { Link } from '../lib/router';
import { ARTICLE_CATEGORY_LABEL, PUBLISHED_ARTICLES, Article } from '../content/articles';
import { matServiceBySlug, MATERNITY_BASE } from '../content/maternity';
import { Crumb } from '../routes';

export const ArticlePage: React.FC<{ article: Article; crumbs: Crumb[] }> = ({ article, crumbs }) => {
  const related = PUBLISHED_ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const svc = article.relatedService ? matServiceBySlug(article.relatedService) : undefined;
  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <PageHero eyebrow={ARTICLE_CATEGORY_LABEL[article.category]} title={article.title}
        intro={<span className="text-sm">Por {article.author} · <time dateTime={article.published}>{article.published}</time>{article.updated && <> · Actualizado <time dateTime={article.updated}>{article.updated}</time></>}</span>} />
      <Section>
        <div className="max-w-3xl flex flex-col gap-4">
          {article.body.map((b, i) => (
            <div key={i} className="flex flex-col gap-3">
              {b.heading && <h2 className="font-serif text-2xl font-bold text-[#3f2a55]">{b.heading}</h2>}
              {b.paragraphs.map((p) => <p key={p} className="text-base text-[#4a454d] leading-relaxed">{p}</p>)}
            </div>
          ))}
          <p className="text-sm text-[#4a454d] p-4 rounded-xl bg-[#f3eef9] border border-[#ebe6f5]">
            Este material es informativo y no reemplaza una consulta profesional.{' '}
            <Link to={svc?.path ?? MATERNITY_BASE} className="font-semibold text-[#645787] underline">{svc ? `Conocé el espacio de ${svc.navLabel.toLowerCase()}` : 'Conocé Maternidad y Crianza'}</Link>.
          </p>
        </div>
      </Section>
      {related.length > 0 && (
        <Section title="Para seguir leyendo" tone="white">
          <ul className="flex flex-col gap-2">{related.map((r) => <li key={r.slug}><Link to={`/recursos/${r.slug}`} className="text-[#645787] font-semibold hover:underline">{r.title}</Link></li>)}</ul>
        </Section>
      )}
    </>
  );
};
