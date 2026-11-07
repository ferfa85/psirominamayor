// Recursos y artículos. NO se publica nada sin revisión de Romina:
// un artículo solo aparece en el sitio con status 'publicado'.
// Temas propuestos (pendientes de redacción y revisión): cambios emocionales en el embarazo;
// puerperio y red de apoyo; cuando la pareja se convierte en familia; emociones en la primera infancia.
export type ArticleCategory =
  | 'embarazo' | 'puerperio' | 'maternidad-paternidad' | 'pareja' | 'crianza-0-5' | 'vinculos-bienestar';

export const ARTICLE_CATEGORY_LABEL: Record<ArticleCategory, string> = {
  embarazo: 'Embarazo',
  puerperio: 'Puerperio',
  'maternidad-paternidad': 'Maternidad y paternidad',
  pareja: 'Pareja',
  'crianza-0-5': 'Crianza de 0 a 5 años',
  'vinculos-bienestar': 'Vínculos y bienestar emocional',
};

export interface ArticleBlock { heading?: string; paragraphs: string[] }

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  author: string;
  published: string; // AAAA-MM-DD
  updated?: string; // AAAA-MM-DD
  status: 'borrador' | 'publicado';
  body: ArticleBlock[];
  /** slug del servicio de maternidad para el CTA contextual */
  relatedService?: string;
}

export const ARTICLES: Article[] = [];
export const PUBLISHED_ARTICLES = ARTICLES.filter((a) => a.status === 'publicado');
