import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from '../lib/router';
import { MATERNITY_BASE } from '../content/maternity';
import { PUBLISHED_ARTICLES } from '../content/articles';

interface HeaderProps {
  path: string;
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  path,
  activeSection,
  onNavigate,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: string; label: string; to?: string; active: boolean }[] = [
    { id: 'inicio', label: 'Inicio', active: path === '/' && activeSection === 'inicio' },
    { id: 'sobre-mi', label: 'Sobre Mí', active: path === '/' && activeSection === 'sobre-mi' },
    { id: 'enfoque-sistemico', label: 'Enfoque Sistémico', active: path === '/' && activeSection === 'enfoque-sistemico' },
    { id: 'servicios', label: 'Servicios', active: path === '/' && activeSection === 'servicios' },
    { id: 'maternidad', label: 'Maternidad y Crianza', to: MATERNITY_BASE, active: path.startsWith(MATERNITY_BASE) },
    { id: 'modalidades', label: 'Modalidades', active: path === '/' && activeSection === 'modalidades' },
    { id: 'preguntas-frecuentes', label: 'Preguntas Frecuentes', active: path === '/' && activeSection === 'preguntas-frecuentes' },
    ...(PUBLISHED_ARTICLES.length ? [{ id: 'recursos', label: 'Recursos', to: '/recursos', active: path.startsWith('/recursos') }] : []),
    { id: 'contacto', label: 'Contacto', active: path === '/' && activeSection === 'contacto' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#faf8fd]/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(62,46,79,0.05)] border-b border-[#ebe6f5]/60 transition-all">
      <div className="h-20 w-full px-4 md:px-6 lg:px-10 max-w-7xl 2xl:max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <img
            alt="Logo Lic. Romina Mayor"
            className="h-9 w-9 object-contain transition-transform group-hover:scale-105 max-[359px]:hidden"
            src="/logo-72.png"
            width={36}
            height={36}
          />
          <div className="flex flex-col">
            <span className="font-serif text-base max-[359px]:text-[13px] sm:text-lg text-[#3f2a55] tracking-tight font-bold whitespace-nowrap">
              Lic. Romina Natalia Mayor
            </span>
            <span className="text-[11px] max-[359px]:text-[9px] text-[#4a454d] tracking-wider uppercase font-medium">
              Psicóloga UBA • M.N. 62.507
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.active;
            const cls = `px-2 2xl:px-3.5 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap ${link.id === 'inicio' ? 'hidden ' : ''}${
              isActive
                ? 'bg-[#ebe6f5] text-[#3f2a55] font-bold shadow-xs'
                : 'text-[#4a454d] hover:text-[#1b1b1f] hover:bg-[#efedf2]'
            }`;
            return link.to ? (
              <Link key={link.id} to={link.to} aria-current={isActive ? 'page' : undefined} className={cls}>
                {link.label}
              </Link>
            ) : (
              <button key={link.id} onClick={() => handleLinkClick(link.id)} aria-current={isActive ? 'location' : undefined} className={cls}>
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* CTA Zone & Avatar */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#3f2a55] text-white font-semibold text-xs sm:text-sm shadow-[0_4px_16px_rgba(63,42,85,0.18)] hover:bg-[#3E2E4F] transition-all duration-300 whitespace-nowrap"
          >
            <span className="sm:hidden xl:inline 2xl:hidden">Agendar</span>
            <span className="hidden sm:inline xl:hidden 2xl:inline">Agendar Consulta</span>
          </button>

          <img
            alt="Lic. Romina Natalia Mayor"
            className="hidden sm:block xl:hidden 2xl:block w-8 h-8 rounded-full object-cover object-top shadow-sm ring-1 ring-[#ebe6f5] shrink-0"
            src="/img/romina-mayor-psicologa-192.jpg"
            width={32}
            height={32}
            decoding="async"
          />

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#4a454d] hover:text-[#1b1b1f] hover:bg-[#ebe6f5] rounded-full transition-colors ml-1"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#faf8fd] border-b border-[#ebe6f5] px-6 py-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const cls = `text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                link.active ? 'bg-[#ebe6f5] text-[#3f2a55] font-bold' : 'text-[#4a454d] hover:bg-[#efedf2]'
              }`;
              return link.to ? (
                <Link key={link.id} to={link.to} aria-current={link.active ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)} className={cls}>
                  {link.label}
                </Link>
              ) : (
                <button key={link.id} onClick={() => handleLinkClick(link.id)} className={cls}>
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-[#ebe6f5] mt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 rounded-full bg-[#3f2a55] text-white font-semibold text-xs text-center"
              >
                Agendar Consulta
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
