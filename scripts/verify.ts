// Verificación del build (npm run build && npm run verify): rutas, SEO, enlaces internos y privacidad.
import fs from 'node:fs';
import path from 'node:path';
import {ROUTES} from '../src/routes.ts';
import {CONTACT_REASONS} from '../src/content/contactReasons.ts';
import {FAQS} from '../src/data.ts';

const dist = path.resolve(import.meta.dirname, '../dist');
const errors: string[] = [];
const ok = (c: boolean, m: string) => { if (!c) errors.push(m); };
const file = (p: string) => (p === '/' ? 'index.html' : `${p.replace(/^\//, '')}/index.html`);

const titles = new Set<string>(); const canon = new Set<string>();
for (const r of ROUTES) {
  const f = path.join(dist, file(r.path));
  ok(fs.existsSync(f), `Falta ${file(r.path)}`);
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  const t = /<title>(.*?)<\/title>/.exec(h)?.[1] ?? '';
  const c = /<link rel="canonical" href="([^"]*)"/.exec(h)?.[1] ?? '';
  ok(!!t && !titles.has(t), `Título vacío o repetido en ${r.path}`); titles.add(t);
  ok(!!c && !canon.has(c) && c.endsWith(r.path === '/' ? '/' : r.path), `Canonical inválido/repetido en ${r.path}: ${c}`); canon.add(c);
  ok(h.includes('application/ld+json'), `Sin JSON-LD en ${r.path}`);
  ok(/id="root">\s*</.test(h) && !h.includes('<div id="root"></div>'), `Sin prerender en ${r.path}`);
  // enlaces internos
  for (const m of h.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)) {
    const p = m[1];
    if (/\.(png|jpg|ico|xml|txt|css|js)$/.test(p) || p.startsWith('/assets/')) continue;
    ok(ROUTES.some((x) => x.path === (p.length > 1 ? p.replace(/\/$/, '') : p)), `Enlace roto en ${r.path}: ${p}`);
  }
  if (r.kind === 'service' || r.kind === 'seo' || r.kind === 'maternity' || r.kind === 'workshops' || r.kind === 'institutional' || r.kind === 'home') {
    ok(h.includes('no son canales de emergencia'), `Falta aviso de emergencias en ${r.path}`);
    ok(h.includes('name="consentimiento"'), `Falta consentimiento en ${r.path}`);
    for (const reason of CONTACT_REASONS) ok(h.includes(`>${reason.label}</option>`), `Falta motivo "${reason.label}" en ${r.path}`);
  }
}
ok(fs.existsSync(path.join(dist, '404.html')), 'Falta 404.html');
const redirects = fs.readFileSync(path.join(dist, '_redirects'), 'utf8');
for (const r of ROUTES.filter((x) => x.path !== '/')) ok(redirects.includes(`${r.path}  ${r.path}/index.html  200`), `_redirects sin ${r.path}`);
const sm = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const r of ROUTES.filter((x) => !x.noindex)) ok(sm.includes(`${r.path === '/' ? '' : r.path}</loc>`), `Sitemap sin ${r.path}`);
ok(ROUTES.filter((r) => r.kind === 'service').length === 4, 'Deben existir 4 páginas de servicio');
ok(ROUTES.filter((r) => r.kind === 'seo').length === 6, 'Deben existir 6 páginas SEO de servicio y zona');
ok(FAQS.filter((f) => f.category === 'maternidad').length >= 7, 'Faltan FAQs de maternidad');
const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const s of ['62.507', 'Un espacio para acompañarte en cada etapa', 'Formación continua', 'Finalizada', 'Universidad de Belgrano']) ok(home.includes(s), `Home sin "${s}"`);
ok(!/(mayor\.romina@gmail\.com\?|dataLayer|gtag)/.test(home), 'La home no debe cargar analítica por defecto');
const idx = fs.readFileSync(path.resolve(import.meta.dirname, '../index.html'), 'utf8');
ok(idx.includes('name="consentimiento"') && idx.includes('data-netlify="true"'), 'Form estático de Netlify desactualizado');

if (errors.length) { console.error('FALLOS:\n- ' + errors.filter(Boolean).join('\n- ')); process.exit(1); }
console.log(`Verificación OK: ${ROUTES.length} rutas, títulos y canonicals únicos, enlaces internos válidos, privacidad y formularios.`);
