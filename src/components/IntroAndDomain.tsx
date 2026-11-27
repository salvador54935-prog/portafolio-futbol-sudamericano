import React, { useState } from 'react';
import { Link2, ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/historicalMatches';
import { EDITORIAL_IMAGES } from '../assets/editorialImages';
import { EditorialImage } from './EditorialImage';

interface IntroAndDomainProps {
  onCopySectionLink: (sectionId: string) => void;
}

const HISTORIC_CLUBS_STRIP = [
  { name: 'Independiente', titles: '7 Libertadores · 2 Intercontinentales', country: 'ARG' },
  { name: 'Boca Juniors', titles: '6 Libertadores · 3 Intercontinentales', country: 'ARG' },
  { name: 'Peñarol', titles: '5 Libertadores · 3 Intercontinentales', country: 'URU' },
  { name: 'Flamengo', titles: '4 Libertadores · 1 Intercontinental', country: 'BRA' },
  { name: 'River Plate', titles: '4 Libertadores · 1 Intercontinental', country: 'ARG' },
  { name: 'Nacional', titles: '3 Libertadores · 3 Intercontinentales', country: 'URU' },
  { name: 'São Paulo', titles: '3 Libertadores · 3 Títulos Mundiales', country: 'BRA' },
  { name: 'Santos', titles: '3 Libertadores · 2 Intercontinentales', country: 'BRA' },
];

export const IntroAndDomain: React.FC<IntroAndDomainProps> = ({ onCopySectionLink }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentEvent = TIMELINE_MILESTONES[selectedIndex];

  return (
    <>
      {/* SECCIÓN A: INTRODUCCIÓN (Archival Cream Paper) */}
      <section
        id="introduccion"
        className="bg-[#F4EFE6] text-[#1A1917] py-16 sm:py-24 border-b border-[#D6CEBE]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D6CEBE]">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7C1D26]">
              01 · Introducción: Dos continentes, dos realidades
            </p>
            <button
              type="button"
              onClick={() => onCopySectionLink('introduccion')}
              aria-label="Copiar enlace de la sección Introducción"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1A1917] transition-colors cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar enlace</span>
            </button>
          </div>

          {/* 70/30 Asymmetric Editorial Layout with Margin Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#1A1917] mb-8">
                ¿Cuándo dejó de ser simétrico el partido entre América del Sur y Europa?
              </h2>

              <div className="space-y-6 text-base sm:text-[1.0625rem] leading-[1.78] text-[#2D2A26] max-w-2xl">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#7C1D26]">
                  Durante más de tres décadas, la Copa Intercontinental no fue una exhibición desigual ni una formalidad estadística. Entre 1960 y 1994, los campeones de la Copa Libertadores viajaron a Madrid, Milán, Lisboa, Mánchester o Tokio para medirse frente a frente con los mejores clubes de Europa y se impusieron en veinte de treinta y tres ediciones disputadas.
                </p>
                <p>
                  Ese equilibrio se apoyaba en una estructura laboral concreta: las ligas sudamericanas retenían a sus futbolistas consagrados durante sus años de madurez deportiva. Figuras como Pelé en Santos, Alberto Spencer en Peñarol, Ricardo Bochini en Independiente o Zico en Flamengo desarrollaron sus mejores ciclos en clubes del continente antes de cualquier migración masiva.
                </p>
                <p>
                  A partir de mediados de la década de 1990, la liberalización del mercado laboral europeo, la expansión comercial de la Liga de Campeones de la UEFA y la asimetría monetaria alteraron la relación de fuerzas. Sin embargo, reducir las últimas tres décadas a una decadencia uniforme sería inexacto: existieron gestas tácticas como las de Boca Juniors (2000 y 2003), São Paulo (2005), Internacional (2006) o Corinthians (2012), y un fenómeno reciente de polarización financiera liderado por clubes brasileños que todavía logran competir en cruces puntuales.
                </p>
              </div>

              <blockquote className="my-10 py-6 border-y border-[#CFC5B3] max-w-2xl">
                <p className="font-serif italic text-xl sm:text-2xl text-[#1A1917] leading-relaxed">
                  «Hubo una época en la que Sudamérica no tenía nada que envidiarle a Europa. Hoy, la distancia parece cada vez mayor. ¿Qué cambió en el fútbol de nuestro continente?»
                </p>
              </blockquote>
            </div>

            {/* Right Margin Rail: Archival Notes & Citations */}
            <aside className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-l border-[#D6CEBE] pt-8 lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#7C1D26] mb-2">
                  Pregunta de investigación
                </p>
                <p className="text-sm leading-relaxed text-[#45413B]">
                  ¿Qué combinación de factores deportivos, reglamentarios, televisivos y migratorios explica la pérdida progresiva de competitividad internacional de los clubes sudamericanos?
                </p>
              </div>

              <div className="pt-6 border-t border-[#D6CEBE]">
                <p className="text-xs font-mono uppercase tracking-wider text-[#57524A] mb-2">
                  Nota metodológica
                </p>
                <p className="text-sm leading-relaxed text-[#45413B]">
                  Este dossier distingue estrictamente entre formatos históricos (Copa Intercontinental 1960–2004, Mundial de Clubes FIFA 2000–2023, Copa Intercontinental FIFA 2024+ y Mundial Ampliado 2025) y separa los ingresos operativos auditados de las valoraciones estimadas de mercado.
                </p>
              </div>

              <div className="pt-6 border-t border-[#D6CEBE]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.trophyArchive}
                  alt="Trofeo plateado de época junto a un balón de cuero cosido y programas históricos sobre madera oscura"
                  figureNumber="Fig. 1"
                  caption="Archivo documental: la memoria material de los títulos intercontinentales sudamericanos."
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECCIÓN B: EL DOMINIO HISTÓRICO + LÍNEA DE TIEMPO INTERACTIVA (Dark Charcoal) */}
      <section
        id="dominio-historico"
        className="bg-[#141413] text-[#F4EFE6] py-16 sm:py-24 border-b border-[#2B2925]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#2B2925]">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9E7B3B] mb-2">
                02 · El Dominio Histórico (1960–1994)
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
                Generaciones doradas y paridad intercontinental
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onCopySectionLink('dominio-historico')}
              aria-label="Copiar enlace de la sección Dominio Histórico"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5AEA2] hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar enlace</span>
            </button>
          </div>

          {/* Two-column editorial split: Archival Plate + Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-14">
            <div className="lg:col-span-6">
              <EditorialImage
                src={EDITORIAL_IMAGES.archivalMatch}
                alt="Fotografía documental en blanco y negro de duelo futbolístico clásico en césped con balón de cuero"
                figureNumber="Fig. 2"
                caption="Entre 1960 y 1994, los clubes de CONMEBOL ganaron 20 Copas Intercontinentales frente a 13 de UEFA."
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-medium text-[#F4EFE6]">
                  Ocho pilares del ciclo continental sudamericano
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#C7C0B3]">
                  La supremacía inicial sudamericana no dependió de un solo país ni de una sola escuela táctica. Se construyó mediante tres polos competitivos —el Río de la Plata (Argentina y Uruguay) y Brasil— capaces de alternar vértigo ofensivo con rigor defensivo y oficio en series de ida y vuelta o a partido único en Japón.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-6 border-t border-[#2B2925]">
                {HISTORIC_CLUBS_STRIP.map((club) => (
                  <div key={club.name} className="flex items-baseline justify-between gap-2 py-1.5 border-b border-[#22201D]">
                    <span className="text-sm font-medium text-[#F4EFE6]">
                      {club.name} <span className="text-xs font-mono text-[#9E7B3B]">({club.country})</span>
                    </span>
                    <span className="text-xs text-[#A8A196] tabular-nums text-right">{club.titles}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Historical Timeline (1960-2025) */}
          <div className="bg-[#1A1917] border border-[#2D2B27] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F4EFE6]">
                  Línea de tiempo interactiva (1960–2025)
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A196] mt-1">
                  Seleccione un año clave para examinar el punto de inflexión entre ambos continentes.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                  disabled={selectedIndex === 0}
                  aria-label="Hito anterior"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#36332E] text-[#F4EFE6] disabled:opacity-35 hover:bg-[#262420] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((i) => Math.min(TIMELINE_MILESTONES.length - 1, i + 1))}
                  disabled={selectedIndex === TIMELINE_MILESTONES.length - 1}
                  aria-label="Siguiente hito"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#36332E] text-[#F4EFE6] disabled:opacity-35 hover:bg-[#262420] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Year Selector */}
            <div
              role="tablist"
              aria-label="Años clave de la historia intercontinental"
              className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-8"
            >
              {TIMELINE_MILESTONES.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIndex(idx)}
                    className={`py-2.5 px-2 text-center font-mono text-sm tabular-nums border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#7C1D26] border-[#7C1D26] text-[#F4EFE6] font-semibold'
                        : 'bg-[#141413] border-[#2E2C28] text-[#B5AEA2] hover:text-[#F4EFE6] hover:border-[#9E7B3B]'
                    }`}
                  >
                    {item.year}
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#2B2925]">
              <div className="lg:col-span-4">
                <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#9E7B3B] tabular-nums">
                  {currentEvent.year}
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-[#B5AEA2] mt-2">
                  Etapa {currentEvent.era} · {currentEvent.clubs}
                </p>
              </div>
              <div className="lg:col-span-8 space-y-3">
                <h4 className="font-serif text-2xl font-medium text-[#F4EFE6]">
                  {currentEvent.title}
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-[#D6CEBE]">
                  {currentEvent.summary}
                </p>
                <p className="text-xs sm:text-sm text-[#9E7B3B] pt-2">
                  Implicancia estructural: <span className="text-[#E3DAC9]">{currentEvent.impact}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
