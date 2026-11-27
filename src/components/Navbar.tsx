import React, { useState, useEffect } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  activeSection: string;
  onOpenSourcesModal: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'dominio-historico', label: 'Historia' },
  { id: 'la-brecha', label: 'La Brecha' },
  { id: 'protagonistas', label: 'Clubes' },
  { id: 'fuga-talentos', label: 'Talentos' },
  { id: 'libertadores-archivo', label: 'Archivo' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenSourcesModal,
  onNavigateSection,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121211]/95 backdrop-blur-sm border-b border-[#2B2925] no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Mark + Isotype */}
        <a
          href="#portada"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('portada');
          }}
          className="flex items-center gap-2.5 text-[#F4EFE6] hover:text-[#D6CEBE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B3B]"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6 shrink-0"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="13" fill="none" stroke="#9E7B3B" strokeWidth="1.5" />
            <path d="M3 16h26" stroke="#7C1D26" strokeWidth="1.5" />
            <path d="M16 3c4 4 4 22 0 26M16 3c-4 4-4 22 0 26" fill="none" stroke="#D6CEBE" strokeWidth="1" opacity="0.7" />
          </svg>
          <span className="font-serif text-base sm:text-lg font-semibold tracking-tight">
            Sudamérica Frente al Mundo
          </span>
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B3B] ${
                  isActive
                    ? 'text-[#F4EFE6] border-[#7C1D26]'
                    : 'text-[#B5AEA2] border-transparent hover:text-[#F4EFE6] hover:border-[#9E7B3B]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSourcesModal}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F4EFE6] bg-[#7C1D26] hover:bg-[#93232E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B3B]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Índice y Fuentes</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4EFE6] border border-[#2B2925] hover:bg-[#1E1D1A] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Reading progress indicator */}
      <div className="w-full h-[2px] bg-[#1F1E1B]" aria-hidden="true">
        <div
          className="h-full bg-[#7C1D26] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2B2925] bg-[#161513] px-4 py-4">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-2.5 text-sm font-medium border-b border-[#24221E] ${
                  activeSection === item.id ? 'text-[#F4EFE6]' : 'text-[#B5AEA2]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSourcesModal();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F4EFE6] bg-[#7C1D26] hover:bg-[#93232E] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Índice, Fuentes y Metodología</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
