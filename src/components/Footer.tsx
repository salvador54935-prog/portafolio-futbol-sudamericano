import React from 'react';
import { ArrowUp, Download } from 'lucide-react';

interface FooterProps {
  authorName: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenNotFoundTest: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  authorName,
  onNavigateSection,
  onOpenNotFoundTest,
}) => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121211] text-[#D6CEBE] border-t border-[#2B2925] no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#24221E]">
          {/* Brand & Editorial Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 text-[#F4EFE6]">
              <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
                <circle cx="16" cy="16" r="13" fill="none" stroke="#9E7B3B" strokeWidth="1.5" />
                <path d="M3 16h26" stroke="#7C1D26" strokeWidth="1.5" />
                <path d="M16 3c4 4 4 22 0 26M16 3c-4 4-4 22 0 26" fill="none" stroke="#D6CEBE" strokeWidth="1" opacity="0.7" />
              </svg>
              <span className="font-serif text-xl font-semibold">Sudamérica Frente al Mundo</span>
            </div>
            <p className="text-sm text-[#A8A196] leading-relaxed max-w-md">
              Investigación digital independiente sobre la evolución histórica, competitiva, económica y formativa del fútbol sudamericano frente a Europa entre 1960 y 2026.
            </p>
            <p className="text-xs font-mono text-[#9E7B3B]">
              Declaración de independencia editorial: Proyecto educativo e informativo sin filiación comercial ni institucional.
            </p>
          </div>

          {/* Main Sections Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F4EFE6] mb-4">
              Secciones principales
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'introduccion', label: 'Introducción' },
                { id: 'dominio-historico', label: 'El Dominio Histórico' },
                { id: 'la-brecha', label: 'La Brecha (1960–2026)' },
                { id: 'intercontinental-mundial', label: 'Intercontinental y Mundial' },
                { id: 'protagonistas', label: 'Grandes Protagonistas' },
                { id: 'fuga-talentos', label: 'La Fuga de Talentos' },
                { id: 'libertadores-archivo', label: 'Campeones de Libertadores' },
                { id: 'desigualdad-economica', label: 'Desigualdad Económica' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }}
                    className="text-[#A8A196] hover:text-[#F4EFE6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Credits, Sources & Utilities */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F4EFE6]">
              Créditos, fuentes y archivo
            </h3>
            <dl className="space-y-2 text-xs text-[#A8A196]">
              <div>
                <dt className="text-[#D6CEBE] font-medium">Investigación y desarrollo:</dt>
                <dd>{authorName}</dd>
              </div>
              <div>
                <dt className="text-[#D6CEBE] font-medium">Fuentes principales:</dt>
                <dd>FIFA, CONMEBOL, UEFA, CIES Football Observatory, Deloitte Football Money League, RSSSF.</dd>
              </div>
              <div>
                <dt className="text-[#D6CEBE] font-medium">Última actualización:</dt>
                <dd>26 de noviembre de 2026</dd>
              </div>
            </dl>

            <div className="pt-2 space-y-3">
              <div>
                <a
                  href="./Sudamerica-Frente-al-Mundo-Offline.zip"
                  download="Sudamerica-Frente-al-Mundo-Offline.zip"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Descargar Sudamerica-Frente-al-Mundo-Offline.zip</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('fuentes-y-legal')}
                  className="text-xs text-[#E5A91A] hover:underline cursor-pointer"
                >
                  Aviso legal y metodología
                </button>
                <span aria-hidden="true" className="text-[#3E3A33]">·</span>
                <button
                  type="button"
                  onClick={onOpenNotFoundTest}
                  className="text-xs text-[#A8A196] hover:text-[#F4EFE6] cursor-pointer"
                >
                  Vista 404
                </button>
                <span aria-hidden="true" className="text-[#3E3A33]">·</span>
                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="inline-flex items-center gap-1 text-xs text-[#F4EFE6] hover:text-[#9E7B3B] cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Volver arriba</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Third-Party Attribution Notice */}
        <div className="pt-8 space-y-3 text-xs text-[#8D867B]">
          <p className="text-[#D6CEBE] font-medium">
            © {currentYear} Sudamérica Frente al Mundo. Todos los derechos reservados.
          </p>
          <p className="leading-relaxed max-w-4xl">
            Nota sobre marcas y material de terceros: Los nombres de clubes, denominaciones de competiciones, escudos históricos, banderas y marcas mencionadas en esta investigación pertenecen a sus respectivos propietarios e instituciones (FIFA, CONMEBOL, UEFA y clubes participantes) y se utilizan exclusivamente con fines informativos, educativos, periodísticos y de identificación histórica. El proyecto no reclama titularidad sobre material o marcas de terceros.
          </p>
        </div>
      </div>
    </footer>
  );
};
