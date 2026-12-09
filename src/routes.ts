import { normalizePath } from './lib/router';
import { MATERNITY_BASE, MATERNITY_LANDING, MATERNITY_SERVICES } from './content/maternity';
import { INSTITUTIONAL, INSTITUTIONAL_PATH } from './content/institutional';
import { PUBLISHED_ARTICLES } from './content/articles';
import { SEO_PAGES } from './content/seoPages';

export type RouteKind = 'home' | 'maternity' | 'service' | 'workshops' | 'resources' | 'article' | 'institutional' | 'seo' | 'notfound';

export interface Crumb { name: string; path: string }

export interface RouteMeta {
  path: string;
  kind: RouteKind;
  slug?: string;
  title: string;
  description: string;
  crumbs: Crumb[]; // incluye la propia página (la home no lleva breadcrumbs)
  noindex?: boolean;
}

const HOME: Crumb = { name: 'Inicio', path: '/' };
const MAT: Crumb = { name: 'Maternidad y Crianza', path: MATERNITY_BASE };
const RES: Crumb = { name: 'Recursos', path: '/recursos' };

export const HOME_META = {
  title: 'Psicóloga en Núñez y Vicente López | Terapia Sistémica, de Pareja y Online',
  description: 'Lic. Romina Mayor, psicóloga UBA (M.N. 62.507). Terapia individual, de pareja y familiar con enfoque sistémico, y acompañamiento en embarazo, puerperio y crianza. Núñez, Vicente López y online.',
};

export const ROUTES: RouteMeta[] = [
  { path: '/', kind: 'home', ...HOME_META, crumbs: [] },
  { path: MATERNITY_BASE, kind: 'maternity', title: MATERNITY_LANDING.metaTitle, description: MATERNITY_LANDING.metaDescription, crumbs: [HOME, MAT] },
  ...SEO_PAGES.map((p): RouteMeta => ({
    path: p.path, kind: 'seo', slug: p.slug, title: p.metaTitle, description: p.metaDescription,
    crumbs: [HOME, { name: p.navLabel, path: p.path }],
  })),
  ...MATERNITY_SERVICES.map((s): RouteMeta => ({
    path: s.path, kind: 'service', slug: s.slug, title: s.metaTitle, description: s.metaDescription,
    crumbs: [HOME, MAT, { name: s.navLabel, path: s.path }],
  })),
  {
    path: `${MATERNITY_BASE}/talleres`, kind: 'workshops',
    title: 'Talleres y encuentros para familias | Romina Mayor',
    description: 'Talleres psicoeducativos sobre embarazo, puerperio, pareja y crianza temprana. Propuestas sujetas a confirmación. Consultá novedades.',
    crumbs: [HOME, MAT, { name: 'Talleres', path: `${MATERNITY_BASE}/talleres` }],
  },
  {
    path: INSTITUTIONAL_PATH, kind: 'institutional', title: INSTITUTIONAL.metaTitle, description: INSTITUTIONAL.metaDescription,
    crumbs: [HOME, { name: 'Instituciones y profesionales', path: INSTITUTIONAL_PATH }],
  },
  {
    // Sin artículos aprobados la página queda fuera del índice y del sitemap.
    path: '/recursos', kind: 'resources', noindex: PUBLISHED_ARTICLES.length === 0,
    title: 'Recursos para familias | Romina Mayor',
    description: 'Materiales psicoeducativos sobre embarazo, puerperio, pareja y crianza de 0 a 5 años.',
    crumbs: [HOME, RES],
  },
  ...PUBLISHED_ARTICLES.map((a): RouteMeta => ({
    path: `/recursos/${a.slug}`, kind: 'article', slug: a.slug, title: `${a.title} | Romina Mayor`, description: a.description,
    crumbs: [HOME, RES, { name: a.title, path: `/recursos/${a.slug}` }],
  })),
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404', kind: 'notfound', title: 'Página no encontrada | Romina Mayor',
  description: 'La página que buscás no existe o cambió de lugar.', crumbs: [HOME], noindex: true,
};

export const findRoute = (path: string): RouteMeta | undefined => {
  const p = normalizePath(path);
  return ROUTES.find((r) => r.path === p);
};
