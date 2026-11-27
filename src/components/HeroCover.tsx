import React, { useState } from 'react';
import { ArrowDown, Check, Download, Edit3, Share2 } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../assets/editorialImages';

interface HeroCoverProps {
  authorName: string;
  onUpdateAuthorName: (name: string) => void;
  onStartExploring: () => void;
  onShareProject: () => void;
  shareFeedback: string | null;
}

export const HeroCover: React.FC<HeroCoverProps> = ({
  authorName,
  onUpdateAuthorName,
  onStartExploring,
  onShareProject,
  shareFeedback,
}) => {
  const [isEditingAuthor, setIsEditingAuthor] = useState(false);
  const [draftAuthor, setDraftAuthor] = useState(authorName);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleSaveAuthor = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftAuthor.trim();
    if (trimmed.length > 0) {
      onUpdateAuthorName(trimmed);
    }
    setIsEditingAuthor(false);
  };

  return (
    <section
      id="portada"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#121211] border-b border-[#2B2925]"
    >
      {/* Full-bleed background photograph with measured contrast scrim */}
      <div className="absolute inset-0 z-0">
        {!heroImgFailed ? (
          <img
            src={EDITORIAL_IMAGES.heroStadium}
            alt="Estadio histórico sudamericano iluminado al anochecer con tribunas colmadas y papel picado sobre el césped"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1A1414] via-[#121211] to-[#1D1A15]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#121211] via-[#121211]/75 to-[#121211]/45"
          aria-hidden="true"
        />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#D6CEBE] mb-5">
            Investigación Histórica y Estadística · 1960–2026
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#F4EFE6] mb-5">
            Sudamérica Frente al Mundo
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[#E3DAC9] leading-snug mb-6 max-w-3xl">
            Del dominio histórico a la pérdida de competitividad{' '}
            <span className="whitespace-nowrap">(1960–2026).</span>
          </p>

          <p className="text-base sm:text-lg text-[#D6CEBE] leading-relaxed max-w-2xl mb-8">
            Hubo una época en la que los campeones de América del Sur competían de igual a igual y vencían a los mayores clubes de Europa. Esta investigación analiza cómo se transformó el equilibrio deportivo entre ambos continentes: desde las noches de gloria intercontinental hasta la fractura financiera de la era moderna y la exportación temprana de futbolistas.
          </p>

          {/* Primary CTA + Secondary Share Action */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              type="button"
              onClick={onStartExploring}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F4EFE6] bg-[#7C1D26] hover:bg-[#93232E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B3B]"
            >
              <span>Comenzar a explorar</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onShareProject}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#E3DAC9] border border-[#3B3832] bg-[#1A1917]/80 hover:bg-[#25231F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7B3B]"
            >
              <Share2 className="w-4 h-4 text-[#9E7B3B]" aria-hidden="true" />
              <span>{shareFeedback ?? 'Compartir investigación'}</span>
            </button>
          </div>

          {/* Editorial Byline (with inline editable author credit) & Dates */}
          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-5 gap-y-2.5 text-xs text-[#C7C0B3]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="uppercase tracking-wider text-[#9E7B3B] font-mono">Autoría:</span>
              {!isEditingAuthor ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#F4EFE6] font-medium">{authorName}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftAuthor(authorName);
                      setIsEditingAuthor(true);
                    }}
                    aria-label="Editar nombre del autor"
                    className="inline-flex items-center gap-1 text-[#B5AEA2] hover:text-[#F4EFE6] underline underline-offset-4 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSaveAuthor} className="inline-flex items-center gap-2">
                  <label htmlFor="author-input" className="sr-only">
                    Nombre del autor del proyecto
                  </label>
                  <input
                    id="author-input"
                    type="text"
                    value={draftAuthor}
                    onChange={(e) => setDraftAuthor(e.target.value)}
                    maxLength={80}
                    className="px-2.5 py-1 text-xs bg-[#1E1D1A] text-[#F4EFE6] border border-[#9E7B3B] focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    aria-label="Guardar autor"
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] cursor-pointer"
                  >
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>Guardar</span>
                  </button>
                </form>
              )}
            </div>

            <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>

            <div>
              <span className="uppercase tracking-wider text-[#9E7B3B] font-mono mr-1.5">Publicación:</span>
              <span>Noviembre 2026</span>
            </div>

            <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>

            <div>
              <span className="uppercase tracking-wider text-[#9E7B3B] font-mono mr-1.5">Última actualización:</span>
              <span>26 de noviembre de 2026</span>
            </div>

            <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>

            <a
              href="./Sudamerica-Frente-al-Mundo-Offline.zip"
              download="Sudamerica-Frente-al-Mundo-Offline.zip"
              className="inline-flex items-center gap-1.5 text-[#E5A91A] hover:text-[#F4EFE6] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Descargar proyecto offline (.zip)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Lead Strip (Full-width operational editorial anchor) */}
      <div className="relative z-10 border-t border-white/15 bg-[#121211]/90">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <p className="font-mono text-[#9E7B3B] tabular-nums text-base font-semibold">22 vs. 21</p>
            <p className="text-[#C7C0B3]">Copa Intercontinental (1960–2004)</p>
          </div>
          <div>
            <p className="font-mono text-[#9E7B3B] tabular-nums text-base font-semibold">4 vs. 16</p>
            <p className="text-[#C7C0B3]">Mundial de Clubes FIFA (2000–2023)</p>
          </div>
          <div>
            <p className="font-mono text-[#9E7B3B] tabular-nums text-base font-semibold">67 ediciones</p>
            <p className="text-[#C7C0B3]">Archivo Libertadores (1960–2026)</p>
          </div>
          <div>
            <p className="font-mono text-[#9E7B3B] tabular-nums text-base font-semibold">€1.161M vs. €202,7M</p>
            <p className="text-[#C7C0B3]">Líder UEFA vs. líder CONMEBOL (Deloitte)</p>
          </div>
        </div>
      </div>
    </section>
  );
};
