// Analítica opt-in y sin datos personales.
// Solo funciona si hay VITE_ANALYTICS_ID (GA4) Y el visitante aceptó. Sin ID no se carga nada.
// Los parámetros pasan por una lista blanca: nunca se envían nombres, teléfonos, mensajes ni motivos clínicos.
const ID: string = (import.meta as any).env?.VITE_ANALYTICS_ID ?? '';
const KEY = 'consent-analytics';
const ALLOWED = ['page', 'service', 'location'] as const;

export type AnalyticsEvent =
  | 'service_page_view' | 'contact_click' | 'whatsapp_click'
  | 'consulta_inicio' | 'form_submit' | 'taller_consulta';

export const analyticsConfigured = () => !!ID;

export const getConsent = (): 'granted' | 'denied' | null => {
  try { return (localStorage.getItem(KEY) as 'granted' | 'denied' | null); } catch { return null; }
};

let loaded = false;
function load() {
  if (loaded || !ID || typeof document === 'undefined') return;
  loaded = true;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false, send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
  document.head.appendChild(s);
}

export function setConsent(v: 'granted' | 'denied') {
  try { localStorage.setItem(KEY, v); } catch { /* sin storage */ }
  if (v === 'granted') load();
}

export function initAnalytics() {
  if (getConsent() === 'granted') load();
}

export function track(name: AnalyticsEvent, params: Partial<Record<(typeof ALLOWED)[number], string>> = {}) {
  if (!ID || getConsent() !== 'granted' || typeof window === 'undefined') return;
  load();
  const clean: Record<string, string> = {};
  for (const k of ALLOWED) if (params[k]) clean[k] = String(params[k]).slice(0, 80);
  (window as any).gtag?.('event', name, clean);
}
