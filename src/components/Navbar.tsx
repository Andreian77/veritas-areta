import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type ActiveScreen = 'home' | 'dictamen';

interface NavbarProps {
  activeScreen: ActiveScreen;
  onNavigateSection: (sectionId: string) => void;
  onSelectScreen: (screen: ActiveScreen) => void;
  onRequestDiagnostic: () => void;
}

export function Navbar({
  activeScreen,
  onNavigateSection,
  onSelectScreen,
  onRequestDiagnostic,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1220px] mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand */}
        <a
          href="#firma"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(() => onNavigateSection('firma'));
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A36F7]"
        >
          <BrandMark size="sm" variant="dark" />
          <span className="font-semibold tracking-[0.12em] text-sm uppercase text-[#0B1220]">
            Veritas &amp; Arete
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-[0.08em] uppercase text-slate-600"
        >
          <a
            href="#firma"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('firma');
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1220] border-b-2 ${
              activeScreen === 'home'
                ? 'border-transparent hover:border-slate-300'
                : 'border-transparent hover:border-slate-300'
            }`}
          >
            Firma
          </a>
          <a
            href="#especialidades"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('especialidades');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1220] border-b-2 border-transparent hover:border-slate-300"
          >
            Especialidades
          </a>
          <a
            href="#metodologia"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('metodologia');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1220] border-b-2 border-transparent hover:border-slate-300"
          >
            Metodología
          </a>
          <button
            type="button"
            onClick={() => onSelectScreen('dictamen')}
            className={`py-1 whitespace-nowrap shrink-0 uppercase tracking-[0.08em] transition-colors cursor-pointer border-b-2 ${
              activeScreen === 'dictamen'
                ? 'text-[#0A36F7] border-[#0A36F7] font-semibold'
                : 'text-slate-600 border-transparent hover:text-[#0B1220] hover:border-slate-300'
            }`}
          >
            Dictamen &amp; NIF
          </button>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contacto');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1220] border-b-2 border-transparent hover:border-slate-300"
          >
            Contacto
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(onRequestDiagnostic)}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
          >
            Solicitar Diagnóstico
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-slate-200 text-slate-700 hover:text-[#0B1220] hover:border-slate-300 transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-5 space-y-3">
          <div className="flex flex-col space-y-2 text-xs font-medium tracking-[0.08em] uppercase text-slate-700">
            <a
              href="#firma"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(() => onNavigateSection('firma'));
              }}
              className="py-2.5 border-b border-slate-100 hover:text-[#0A36F7]"
            >
              Firma
            </a>
            <a
              href="#especialidades"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(() => onNavigateSection('especialidades'));
              }}
              className="py-2.5 border-b border-slate-100 hover:text-[#0A36F7]"
            >
              Especialidades
            </a>
            <a
              href="#metodologia"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(() => onNavigateSection('metodologia'));
              }}
              className="py-2.5 border-b border-slate-100 hover:text-[#0A36F7]"
            >
              Metodología
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onSelectScreen('dictamen'))}
              className="py-2.5 text-left border-b border-slate-100 uppercase tracking-[0.08em] text-[#0A36F7] font-semibold"
            >
              Dictamen &amp; NIF
            </button>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(() => onNavigateSection('contacto'));
              }}
              className="py-2.5 border-b border-slate-100 hover:text-[#0A36F7]"
            >
              Contacto
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleLinkClick(onRequestDiagnostic)}
            className="w-full py-3 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
          >
            Solicitar Diagnóstico
          </button>
        </div>
      )}
    </header>
  );
}
