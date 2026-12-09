import fs from 'node:fs';
import path from 'node:path';
import {execSync} from 'node:child_process';
import {renderToString} from 'react-dom/server';
import App from '../src/App.tsx';
import {FAQS, SERVICES, PHONE_NUMBER_DISPLAY} from '../src/data.ts';
import {ROUTES, NOT_FOUND_META, RouteMeta} from '../src/routes.ts';
import {MATERNITY_SERVICES, matServiceBySlug} from '../src/content/maternity.ts';
import {faqsByIds} from '../src/components/FaqBlock.tsx';
import {MATERNITY_LANDING} from '../src/content/maternity.ts';
import {ARTICLES} from '../src/content/articles.ts';
import {seoPageBySlug} from '../src/content/seoPages.ts';

const dist = path.resolve(import.meta.dirname, '../dist');
const envFile = fs.readFileSync(path.resolve(import.meta.dirname, '../.env'), 'utf8');
const SITE_URL = (process.env.VITE_SITE_URL ?? /VITE_SITE_URL=(\S+)/.exec(envFile)?.[1] ?? '').replace(/\/$/, '');
if (!SITE_URL) throw new Error('Falta VITE_SITE_URL');

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Lic. Romina Natalia Mayor | Psicoterapia Sistémica',
      inLanguage: 'es-AR',
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#romina`,
      name: 'Romina Natalia Mayor',
      jobTitle: 'Licenciada en Psicología (UBA) - Psicoterapeuta sistémica',
      image: `${SITE_URL}/img/romina-mayor-psicologa.jpg`,
      alumniOf: 'Universidad de Buenos Aires',
      identifier: 'M.N. 62.507',
      knowsAbout: ['Psicoterapia sistémica', 'Terapia de pareja', 'Terapia familiar', 'Terapia individual', 'Supervisión clínica'],
      worksFor: {'@id': `${SITE_URL}/#consultorio`},
    },
    {
      '@type': ['ProfessionalService', 'MedicalBusiness'],
      '@id': `${SITE_URL}/#consultorio`,
      name: 'Lic. Romina Natalia Mayor - Psicoterapia Sistémica',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/img/consultorio-psicoterapia-sistemica.jpg`,
      telephone: PHONE_NUMBER_DISPLAY,
      email: 'mayor.romina@gmail.com',
      priceRange: '$$',
      areaServed: [
        {'@type': 'City', name: 'Ciudad Autónoma de Buenos Aires'},
        {'@type': 'AdministrativeArea', name: 'Núñez, CABA'},
        {'@type': 'City', name: 'Vicente López'},
        {'@type': 'Country', name: 'Argentina'},
      ],
      address: {'@type': 'PostalAddress', addressLocality: 'Núñez, Ciudad Autónoma de Buenos Aires', addressCountry: 'AR'},
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '20:00',
      },
      founder: {'@id': `${SITE_URL}/#romina`},
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de psicoterapia',
        itemListElement: [
          ...SERVICES.map((s) => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name: s.title, description: s.shortDesc}})),
          ...MATERNITY_SERVICES.map((s) => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name: s.title, description: s.cardIntro}})),
        ],
      },
    },
  ],
};

const faqPage = (items: {question: string; answer: string}[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}})),
});

function routeGraph(r: RouteMeta) {
  const url = `${SITE_URL}${r.path === '/' ? '/' : r.path}`;
  const extra: object[] = [];
  if (r.crumbs.length) {
    extra.push({
      '@type': 'BreadcrumbList',
      itemListElement: r.crumbs.map((c, i) => ({'@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`})),
    });
  }
  if (r.kind === 'home') extra.push(faqPage(FAQS));
  if (r.kind === 'maternity') {
    extra.push({'@type': 'CollectionPage', '@id': `${url}#page`, url, name: r.title, about: 'Acompañamiento psicológico en embarazo, puerperio y crianza', isPartOf: {'@id': `${SITE_URL}/#website`}});
    extra.push(faqPage(faqsByIds(MATERNITY_LANDING.faqIds)));
  }
  if (r.kind === 'service') {
    const s = matServiceBySlug(r.slug!)!;
    extra.push({'@type': 'Service', '@id': `${url}#service`, name: s.title, description: s.metaDescription, url, provider: {'@id': `${SITE_URL}/#romina`}, areaServed: [{'@type': 'City', name: 'Ciudad Autónoma de Buenos Aires'}, {'@type': 'City', name: 'Vicente López'}]});
    extra.push(faqPage(faqsByIds(s.faqIds)));
  }
  if (r.kind === 'seo') {
    const p = seoPageBySlug(r.slug!)!;
    const provider = {'@id': `${SITE_URL}/#romina`};
    if (p.type === 'service') {
      extra.push({'@type': 'Service', '@id': `${url}#service`, name: p.title, serviceType: p.navLabel, description: p.metaDescription, url, provider, areaServed: [{'@type': 'City', name: 'Ciudad Autónoma de Buenos Aires'}, {'@type': 'City', name: 'Vicente López'}]});
    } else {
      extra.push({'@type': 'WebPage', '@id': `${url}#page`, url, name: p.title, description: p.metaDescription, isPartOf: {'@id': `${SITE_URL}/#website`}, about: {'@id': `${SITE_URL}/#consultorio`}});
    }
    extra.push(faqPage(p.faqs));
  }
  if (r.kind === 'article') {
    const a = ARTICLES.find((x) => x.slug === r.slug)!;
    extra.push({'@type': 'Article', headline: a.title, description: a.description, datePublished: a.published, dateModified: a.updated ?? a.published, author: {'@id': `${SITE_URL}/#romina`}, mainEntityOfPage: url});
  }
  return {'@context': 'https://schema.org', '@graph': [...jsonLd['@graph'], ...extra]};
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const indexPath = path.join(dist, 'index.html');
const template = fs.readFileSync(indexPath, 'utf8');

function render(r: RouteMeta) {
  const url = `${SITE_URL}${r.path === '/' ? '/' : r.path}`;
  let h = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(r.description)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(r.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(r.description)}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(r.title)}"`)
    .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${esc(r.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`);
  if (r.noindex) h = h.replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, follow"');
  h = h
    .replace('<div id="root"></div>', `<div id="root">${renderToString(<App initialPath={r.path} />)}</div>`)
    .replace('</head>', `<script type="application/ld+json">${JSON.stringify(routeGraph(r)).replace(/</g, '\\u003c')}</script>\n</head>`);
  return h;
}

let total = 0;
for (const r of ROUTES) {
  const html = render(r);
  const out = r.path === '/' ? indexPath : path.join(dist, r.path, 'index.html');
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, html);
  total++;
}
fs.writeFileSync(path.join(dist, '404.html'), render(NOT_FOUND_META));

// lastmod = fecha del último commit (estable entre builds sin cambios); si no hay git, se omite.
let lastmod = '';
try { lastmod = execSync('git log -1 --format=%cs', {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim(); } catch { /* sin git */ }
const lm = /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? `<lastmod>${lastmod}</lastmod>` : '';
const urls = ROUTES.filter((r) => !r.noindex)
  .map((r) => `  <url><loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>${lm}<changefreq>monthly</changefreq><priority>${r.path === '/' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
// Netlify redirige /ruta -> /ruta/ cuando existe la carpeta; canonical y sitemap usan la URL sin barra,
// así que se sirve /ruta directamente (200) para evitar el 301 y las señales contradictorias.
const rewrites = ROUTES.filter((r) => r.path !== '/').map((r) => `${r.path}  ${r.path}/index.html  200`).join('\n');
fs.writeFileSync(path.join(dist, '_redirects'), `${rewrites}\n`);
console.log(`Prerender OK (${SITE_URL}): ${total} rutas + 404`);
