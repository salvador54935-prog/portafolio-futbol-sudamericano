import React, { useState } from 'react';
import { Link2, ExternalLink, Printer, ArrowUp, X, BookOpen, Scale, Download } from 'lucide-react';
import { ASSET_ATTRIBUTIONS, RESEARCH_SOURCES } from '../data/sources';

interface ConclusionsAndLegalProps {
  onCopySectionLink: (sectionId: string) => void;
  onTriggerPrint: () => void;
}

export const ConclusionsAndLegal: React.FC<ConclusionsAndLegalProps> = ({
  onCopySectionLink,
  onTriggerPrint,
}) => {
  const [activeInfoTab, setActiveInfoTab] = useState<'sources' | 'methodology' | 'credits'>('sources');

  return (
    <>
      {/* SECCIÓN I: CONCLUSIONES Y FUTURO */}
      <section
        id="conclusiones"
        className="bg-[#F4EFE6] text-[#1A1917] py-16 sm:py-24 border-b border-[#D6CEBE]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D6CEBE]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7C1D26] mb-2">
                09 · Conclusiones y Futuro
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
                ¿Qué provocó la brecha y qué margen real existe para competir?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 no-print">
              <a
                href="./Sudamerica-Frente-al-Mundo-Offline.zip"
                download="Sudamerica-Frente-al-Mundo-Offline.zip"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Descargar ZIP offline</span>
              </a>
              <button
                type="button"
                onClick={onTriggerPrint}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-[#FBF9F5] border border-[#CFC5B3] text-[#1A1917] hover:border-[#7C1D26] cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Vista de impresión</span>
              </button>
              <button
                type="button"
                onClick={() => onCopySectionLink('conclusiones')}
                aria-label="Copiar enlace de la sección Conclusiones"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1A1917] cursor-pointer whitespace-nowrap"
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copiar enlace</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-4 p-6 bg-[#FBF9F5] border border-[#D6CEBE]">
              <p className="text-xs font-mono uppercase tracking-wider text-[#7C1D26] mb-2">
                1. Factores verificados de la brecha
              </p>
              <p className="text-sm leading-relaxed text-[#2D2A26]">
                Los datos muestran una convergencia de cuatro variables: la desregulación laboral europea desde 1995 (Ley Bosman), la concentración de ingresos globales de TV en cinco ligas de Europa Occidental, la salida de futbolistas sudamericanos cerca de los 18–21 años y la debilidad cambiaria e institucional en varias ligas locales de Sudamérica.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 bg-[#FBF9F5] border border-[#D6CEBE]">
              <p className="text-xs font-mono uppercase tracking-wider text-[#7C1D26] mb-2">
                2. Quiénes resisten y por qué
              </p>
              <p className="text-sm leading-relaxed text-[#2D2A26]">
                La investigación desmiente una caída homogénea. Brasil consolidó un ecosistema financiero superior dentro del continente: Flamengo ingresó en el Top 30 mundial de ingresos (Deloitte) y en el Mundial de Clubes 2025 equipos brasileños derrotaron al PSG (Botafogo), al Chelsea (Flamengo) y al Inter de Milán (Fluminense), probando que a partido único la competitividad persiste cuando hay estabilidad económica.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 bg-[#FBF9F5] border border-[#D6CEBE]">
              <p className="text-xs font-mono uppercase tracking-wider text-[#7C1D26] mb-2">
                3. Escenario y reformas posibles
              </p>
              <p className="text-sm leading-relaxed text-[#2D2A26]">
                Igualar los presupuestos de la Premier League o el Real Madrid resulta improbable a corto plazo por escala económica. No obstante, el margen de mejora sudamericano pasa por profesionalizar la gobernanza de los clubes, renegociar colectivamente derechos audiovisuales internacionales, ordenar calendarios domésticos y crear incentivos para retener talentos al menos hasta los 21–22 años.
              </p>
            </div>
          </div>

          {/* Fuentes, Metodología, Política Editorial y Créditos */}
          <div id="fuentes-y-legal" className="bg-[#FBF9F5] border border-[#CFC5B3] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E2DACB]">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-[#7C1D26]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#1A1917]">
                  Fuentes, metodología editorial y atribuciones
                </h3>
              </div>

              <div role="tablist" aria-label="Apartados documentales" className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeInfoTab === 'sources'}
                  onClick={() => setActiveInfoTab('sources')}
                  className={`px-3.5 py-1.5 text-xs font-medium border cursor-pointer ${
                    activeInfoTab === 'sources'
                      ? 'bg-[#1A1917] text-[#F4EFE6] border-[#1A1917]'
                      : 'bg-[#F4EFE6] text-[#2D2A26] border-[#CFC5B3] hover:border-[#7C1D26]'
                  }`}
                >
                  Fuentes consultadas ({RESEARCH_SOURCES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeInfoTab === 'methodology'}
                  onClick={() => setActiveInfoTab('methodology')}
                  className={`px-3.5 py-1.5 text-xs font-medium border cursor-pointer ${
                    activeInfoTab === 'methodology'
                      ? 'bg-[#1A1917] text-[#F4EFE6] border-[#1A1917]'
                      : 'bg-[#F4EFE6] text-[#2D2A26] border-[#CFC5B3] hover:border-[#7C1D26]'
                  }`}
                >
                  Política editorial y aviso legal
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeInfoTab === 'credits'}
                  onClick={() => setActiveInfoTab('credits')}
                  className={`px-3.5 py-1.5 text-xs font-medium border cursor-pointer ${
                    activeInfoTab === 'credits'
                      ? 'bg-[#1A1917] text-[#F4EFE6] border-[#1A1917]'
                      : 'bg-[#F4EFE6] text-[#2D2A26] border-[#CFC5B3] hover:border-[#7C1D26]'
                  }`}
                >
                  Atribución de imágenes y recursos
                </button>
              </div>
            </div>

            {activeInfoTab === 'sources' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {RESEARCH_SOURCES.map((src) => (
                  <div key={src.id} className="p-4 bg-[#F4EFE6] border border-[#DFD7C8]">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#7C1D26] mb-1">
                      <span>{src.category} · {src.period}</span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#45413B] hover:text-[#1A1917] underline"
                      >
                        <span>Sitio oficial</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                    <h4 className="font-serif text-base font-semibold text-[#1A1917]">
                      {src.institution}
                    </h4>
                    <p className="text-xs font-medium text-[#2D2A26] mt-0.5">{src.title}</p>
                    <p className="text-xs text-[#57524A] mt-1.5 leading-relaxed">{src.scope}</p>
                  </div>
                ))}
              </div>
            )}

            {activeInfoTab === 'methodology' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed text-[#2D2A26]">
                <div className="space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-[#1A1917]">
                    Propósito informativo e independencia editorial
                  </h4>
                  <p>
                    «Sudamérica Frente al Mundo» es una publicación digital independiente de investigación deportiva con fines educativos, históricos e informativos. No mantiene vínculos comerciales ni institucionales con confederaciones, federaciones ni clubes analizados.
                  </p>
                  <h4 className="font-serif text-lg font-semibold text-[#1A1917] pt-2">
                    Criterios de verificación y correcciones
                  </h4>
                  <p>
                    Cada marcador histórico, campeón y cifra financiera ha sido contrastado con registros de FIFA, CONMEBOL, UEFA, CIES Football Observatory, Deloitte Football Money League y archivos estadísticos de RSSSF. Las cifras no verificables —como montos confidenciales de traspasos o balances no publicados en el Top 30 de Deloitte— se omiten o se señalan como ausentes.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-[#1A1917]">
                    Estadísticas oficiales frente a estimaciones
                  </h4>
                  <p>
                    La investigación distingue explícitamente entre hechos verificados (marcadores, campeones, edades de debut y salida), cifras contables auditadas (ingresos operativos de Deloitte) y estimaciones de mercado (valor agregado de planteles de Transfermarkt), así como entre datos e interpretación periodística.
                  </p>
                  <h4 className="font-serif text-lg font-semibold text-[#1A1917] pt-2">
                    Privacidad y datos locales
                  </h4>
                  <p>
                    Esta aplicación funciona íntegramente en el navegador sin recopilar datos personales, analíticas invasivas ni cookies de seguimiento. Únicamente almacena en el almacenamiento local del propio navegador (<code>localStorage</code>) el nombre de autoría si el usuario decide editarlo en portada.
                  </p>
                </div>
              </div>
            )}

            {activeInfoTab === 'credits' && (
              <div className="space-y-3">
                <p className="text-xs text-[#57524A] mb-3">
                  Todas las fotografías utilizadas en este sitio fueron generadas como ilustraciones editoriales propias del proyecto para evitar el uso no autorizado de fotografías protegidas por agencias externas.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ASSET_ATTRIBUTIONS.map((asset) => (
                    <div key={asset.id} className="p-3.5 bg-[#F4EFE6] border border-[#DFD7C8] text-xs">
                      <p className="font-mono text-[11px] text-[#7C1D26] mb-0.5">{asset.section}</p>
                      <p className="font-medium text-[#1A1917]">{asset.description}</p>
                      <p className="text-[#45413B] mt-1">{asset.origin}</p>
                      <p className="text-[#6B655B] mt-0.5">{asset.licenseNote}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

interface SourcesDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
}

const ALL_CHAPTERS = [
  { id: 'portada', num: '00', title: 'Portada Editorial' },
  { id: 'introduccion', num: '01', title: 'Introducción: Dos continentes, dos realidades' },
  { id: 'dominio-historico', num: '02', title: 'El Dominio Histórico y Línea de Tiempo' },
  { id: 'la-brecha', num: '03', title: 'La Brecha: Antes y Después (1960–2026)' },
  { id: 'intercontinental-mundial', num: '04', title: 'Copa Intercontinental y Mundial de Clubes' },
  { id: 'protagonistas', num: '05', title: 'Los Grandes Protagonistas (4 clubes)' },
  { id: 'fuga-talentos', num: '06', title: 'La Fuga de Talentos: Explorador' },
  { id: 'libertadores-archivo', num: '07', title: 'Archivo Libertadores (1960–2026)' },
  { id: 'desigualdad-economica', num: '08', title: 'La Desigualdad Económica' },
  { id: 'conclusiones', num: '09', title: 'Conclusiones, Fuentes y Política Editorial' },
];

export const SourcesIndexModal: React.FC<SourcesDrawerModalProps> = ({
  isOpen,
  onClose,
  onJumpToSection,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-modal-title"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 no-print"
    >
      <div className="bg-[#161513] text-[#F4EFE6] border border-[#34312C] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#2B2925]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#9E7B3B]" aria-hidden="true" />
            <h2 id="index-modal-title" className="font-serif text-2xl font-semibold">
              Índice completo y fuentes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar índice"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#33302B] hover:bg-[#24221E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Índice de capítulos" className="space-y-1.5 mb-8">
          {ALL_CHAPTERS.map((chap) => (
            <button
              key={chap.id}
              type="button"
              onClick={() => {
                onClose();
                onJumpToSection(chap.id);
              }}
              className="w-full flex items-baseline gap-4 px-3 py-2.5 text-left hover:bg-[#22201C] border-b border-[#24221E] transition-colors cursor-pointer"
            >
              <span className="font-mono text-xs text-[#9E7B3B] tabular-nums">{chap.num}</span>
              <span className="text-sm font-medium text-[#F4EFE6]">{chap.title}</span>
            </button>
          ))}
        </nav>

        <div className="pt-4 border-t border-[#2B2925] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToSection('fuentes-y-legal');
              }}
              className="text-xs font-mono text-[#E5A91A] hover:underline cursor-pointer"
            >
              Ir al apartado de bibliografía y política editorial →
            </button>
            <a
              href="./Sudamerica-Frente-al-Mundo-Offline.zip"
              download="Sudamerica-Frente-al-Mundo-Offline.zip"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Descargar ZIP offline</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#262420] text-[#F4EFE6] hover:bg-[#7C1D26] cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Volver arriba</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const NotFoundView: React.FC<{ onReturnHome: () => void }> = ({ onReturnHome }) => {
  return (
    <main className="min-h-[75vh] bg-[#121211] text-[#F4EFE6] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full border border-[#2D2B27] bg-[#1A1917] p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9E7B3B] mb-3">
          Error 404 · Documento no localizado
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6] mb-4">
          Esta página no forma parte del archivo
        </h1>
        <p className="text-sm leading-relaxed text-[#C7C0B3] mb-8">
          La ruta solicitada no existe dentro de «Sudamérica Frente al Mundo». Puedes regresar a la portada editorial para recorrer la investigación completa desde 1960 hasta 2026.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] transition-colors cursor-pointer"
        >
          <span>Volver a la portada principal</span>
        </button>
      </div>
    </main>
  );
};
