import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SystemicSection } from './components/SystemicSection';
import { ServicesSection } from './components/ServicesSection';
import { StepsSection } from './components/StepsSection';
import { ModalitiesSection } from './components/ModalitiesSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HomeAreas } from './components/HomeAreas';
import { ConsentBanner } from './components/ConsentBanner';
import { BookingModal } from './components/BookingModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { SystemicModal } from './components/SystemicModal';
import { MaternityLanding } from './pages/MaternityLanding';
import { MaternityServicePage } from './pages/MaternityServicePage';
import { WorkshopsPage } from './pages/WorkshopsPage';
import { InstitutionalPage } from './pages/InstitutionalPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ArticlePage } from './pages/ArticlePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SeoPage } from './pages/SeoPage';
import { ServiceType, ServiceDetail, ContactReasonId } from './types';
import { waUrl } from './lib/contact';
import { RouterContext, normalizePath } from './lib/router';
import { analyticsConfigured, initAnalytics, track } from './lib/analytics';
import { findRoute, NOT_FOUND_META, RouteMeta } from './routes';
import { matServiceBySlug } from './content/maternity';
import { ARTICLES } from './content/articles';
import { seoPageBySlug } from './content/seoPages';

function reasonForRoute(r?: RouteMeta): ContactReasonId | undefined {
  if (!r) return undefined;
  if (r.kind === 'service') return matServiceBySlug(r.slug!)?.reasonId;
  if (r.kind === 'seo') return seoPageBySlug(r.slug!)?.reasonId;
  if (r.kind === 'workshops') return 'talleres';
  if (r.kind === 'institutional') return 'institucional';
  if (r.kind === 'maternity') return 'general';
  return undefined;
}

const SERVICE_TYPES: ContactReasonId[] = ['individual', 'pareja', 'familia', 'supervision'];

export default function App({ initialPath = '/' }: { initialPath?: string }) {
  const [loc, setLoc] = useState(() => ({ path: normalizePath(initialPath), hash: '', tick: 0 }));
  const route: RouteMeta = findRoute(loc.path) ?? NOT_FOUND_META;
  const [selectedService, setSelectedService] = useState<ServiceType>('individual');
  const [contactReason, setContactReason] = useState<ContactReasonId>(() => reasonForRoute(findRoute(initialPath)) ?? 'individual');
  const [activeSection, setActiveSection] = useState<string>('inicio');

  // Modals state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingInitialService, setBookingInitialService] = useState<ServiceType>('individual');
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceDetail | null>(null);
  const [isSystemicModalOpen, setIsSystemicModalOpen] = useState(false);

  const navigate = useCallback((to: string) => {
    const [pathPart, hash = ''] = to.split('#');
    const path = normalizePath(pathPart || window.location.pathname);
    window.history.pushState({}, '', pathPart ? to : `${window.location.pathname}#${hash}`);
    setLoc((l) => ({ path, hash, tick: l.tick + 1 }));
  }, []);

  useEffect(() => {
    const onPop = () => setLoc((l) => ({ path: normalizePath(window.location.pathname), hash: window.location.hash.slice(1), tick: l.tick + 1 }));
    window.addEventListener('popstate', onPop);
    initAnalytics();
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Tras navegar: ir al ancla o al tope; actualizar título, descripción y canonical.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    document.title = route.title;
    const setAttr = (sel: string, attr: string, val: string) => document.head.querySelector(sel)?.setAttribute(attr, val);
    const site = (import.meta as any).env?.VITE_SITE_URL || window.location.origin;
    const url = `${site}${route.path === '/' ? '/' : route.path}`;
    setAttr('meta[name="description"]', 'content', route.description);
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[property="og:title"]', 'content', route.title);
    setAttr('meta[property="og:description"]', 'content', route.description);
    setAttr('meta[name="twitter:title"]', 'content', route.title);
    setAttr('meta[name="twitter:description"]', 'content', route.description);
    setAttr('meta[name="robots"]', 'content', route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    if (loc.hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(loc.hash);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
      });
    } else window.scrollTo({ top: 0 });
    // Los motivos de consulta de cada página se reinician al entrar.
    setContactReason(reasonForRoute(route) ?? selectedService);
  }, [loc.tick]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll spy to detect active section in viewport
  useEffect(() => {
    if (route.kind !== 'home') return;
    const handleScroll = () => {
      const sections = [
        'inicio',
        'sobre-mi',
        'enfoque-sistemico',
        'servicios',
        'modalidades',
        'preguntas-frecuentes',
        'contacto',
      ];

      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route.kind]);

  const scrollToSection = (id: string) => {
    if (loc.path !== '/') { navigate(`/#${id}`); return; }
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Header height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const setService = (srv: ServiceType) => { setSelectedService(srv); setContactReason(srv); };
  const onReasonChange = (r: ContactReasonId) => {
    setContactReason(r);
    if (SERVICE_TYPES.includes(r)) setSelectedService(r as ServiceType);
  };

  const handleOpenBooking = (serviceId: ServiceType = selectedService) => {
    setBookingInitialService(serviceId);
    setIsBookingModalOpen(true);
  };

  const homeContent = (
    <>
      <Hero
        selectedService={selectedService}
        onSelectService={setService}
        onNavigateToServices={() => scrollToSection('servicios')}
      />
      <HomeAreas onGoServices={() => scrollToSection('servicios')} />
      <AboutSection />
      <SystemicSection
        onOpenSystemicModal={() => setIsSystemicModalOpen(true)}
        onStartConsult={() => scrollToSection('contacto')}
      />
      <ServicesSection
        selectedService={selectedService}
        onSelectService={setService}
        onOpenDetails={(detail) => setActiveServiceDetail(detail)}
        onOpenBookingForService={(serviceId) => handleOpenBooking(serviceId)}
      />
      <StepsSection onStartBooking={() => handleOpenBooking(selectedService)} />
      <ModalitiesSection />
      <FaqSection />
      <ContactSection reason={contactReason} onReasonChange={onReasonChange} location="home" />
    </>
  );

  let content: React.ReactNode;
  switch (route.kind) {
    case 'home': content = homeContent; break;
    case 'maternity': content = <MaternityLanding crumbs={route.crumbs} reason={contactReason} onReasonChange={onReasonChange} />; break;
    case 'service': content = <MaternityServicePage service={matServiceBySlug(route.slug!)!} crumbs={route.crumbs} reason={contactReason} onReasonChange={onReasonChange} />; break;
    case 'seo': content = <SeoPage page={seoPageBySlug(route.slug!)!} crumbs={route.crumbs} reason={contactReason} onReasonChange={onReasonChange} />; break;
    case 'workshops': content = <WorkshopsPage crumbs={route.crumbs} reason={contactReason} onReasonChange={onReasonChange} />; break;
    case 'institutional': content = <InstitutionalPage crumbs={route.crumbs} reason={contactReason} onReasonChange={onReasonChange} />; break;
    case 'resources': content = <ResourcesPage crumbs={route.crumbs} />; break;
    case 'article': content = <ArticlePage article={ARTICLES.find((a) => a.slug === route.slug)!} crumbs={route.crumbs} />; break;
    default: content = <NotFoundPage />;
  }

  return (
    <RouterContext.Provider value={{ path: loc.path, navigate }}>
    <div className="min-h-screen bg-[#faf8fd] text-[#1b1b1f] selection:bg-[#d7c6fe] selection:text-[#5e5080] font-sans">
      <Header
        path={loc.path}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenBooking={() => handleOpenBooking(selectedService)}
      />

      <main className="w-full pt-20" id="inicio">
        {content}
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Discrete Floating WhatsApp Button */}
      <a
        aria-label="Consultar por WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#059669] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(5,150,105,0.35)] hover:scale-105 hover:bg-emerald-700 transition-all duration-300 group"
        href={waUrl('general')}
        onClick={() => track('whatsapp_click', { location: 'flotante' })}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="sr-only">Consultar por WhatsApp</span>
        {/* Tooltip on hover */}
        <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#3f2a55] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-md">
          Consultar directamente
        </span>
      </a>

      {/* Interactive Booking / Consultation Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialService={bookingInitialService}
        onSuccess={() => {}}
      />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onSchedule={(srvId) => handleOpenBooking(srvId as ServiceType)}
      />

      {/* Systemic Theoretical Comparison Modal */}
      <SystemicModal
        isOpen={isSystemicModalOpen}
        onClose={() => setIsSystemicModalOpen(false)}
        onStartConsult={() => {
          setIsSystemicModalOpen(false);
          scrollToSection('contacto');
        }}
      />
      <ConsentBanner />
    </div>
    </RouterContext.Provider>
  );
}
