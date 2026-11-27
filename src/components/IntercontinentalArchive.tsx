import React, { useState, useMemo } from 'react';
import { Link2, Search, RotateCcw } from 'lucide-react';
import {
  COMPETITION_METADATA,
  CompetitionType,
  HISTORICAL_MATCHES,
} from '../data/historicalMatches';
import { filterMatches } from '../utils/analysis';
import { CountryFlag } from './ClubShield';

interface IntercontinentalArchiveProps {
  onCopySectionLink: (sectionId: string) => void;
}

export const IntercontinentalArchive: React.FC<IntercontinentalArchiveProps> = ({
  onCopySectionLink,
}) => {
  const [activeComp, setActiveComp] = useState<CompetitionType>('intercontinental_1960_2004');
  const [query, setQuery] = useState('');
  const [onlyFinals, setOnlyFinals] = useState(false);

  const activeMeta = useMemo(
    () => COMPETITION_METADATA.find((c) => c.id === activeComp) ?? COMPETITION_METADATA[0],
    [activeComp]
  );

  const matches = useMemo(
    () =>
      filterMatches(HISTORICAL_MATCHES, {
        competition: activeComp,
        query,
        onlyFinals,
      }),
    [activeComp, query, onlyFinals]
  );

  return (
    <section
      id="intercontinental-mundial"
      className="bg-[#141413] text-[#F4EFE6] py-16 sm:py-24 border-b border-[#2B2925]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#2B2925]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9E7B3B] mb-2">
              04 · Archivo de Competiciones Internacionales
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
              Copa Intercontinental y Mundial de Clubes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onCopySectionLink('intercontinental-mundial')}
            aria-label="Copiar enlace del archivo Intercontinental y Mundial de Clubes"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5AEA2] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar enlace</span>
          </button>
        </div>

        {/* Competition Format Tabs */}
        <div
          role="tablist"
          aria-label="Formatos de competición internacional"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-8"
        >
          {COMPETITION_METADATA.map((comp) => {
            const active = comp.id === activeComp;
            return (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveComp(comp.id);
                  setOnlyFinals(false);
                }}
                className={`p-3.5 text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#7C1D26] border-[#7C1D26] text-[#F4EFE6]'
                    : 'bg-[#1A1917] border-[#2E2C28] text-[#C7C0B3] hover:border-[#9E7B3B] hover:text-[#F4EFE6]'
                }`}
              >
                <span className="block text-xs sm:text-sm font-semibold leading-snug">
                  {comp.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Format Specification Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 bg-[#1A1917] border border-[#2D2B27] mb-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#9E7B3B] mb-1">
              Formato y participantes
            </p>
            <p className="text-sm text-[#D6CEBE] leading-relaxed">{activeMeta.format}</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#2B2925] lg:pl-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#9E7B3B] mb-1">
              Balance histórico
            </p>
            <p className="text-sm text-[#D6CEBE] leading-relaxed">{activeMeta.editionsNote}</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#2B2925] lg:pl-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#9E7B3B] mb-1">
              Precisión histórica
            </p>
            <p className="text-sm text-[#A8A196] leading-relaxed">{activeMeta.caveat}</p>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="match-search-input" className="sr-only">
              Buscar club, año o país en los enfrentamientos
            </label>
            <Search
              className="w-4 h-4 text-[#A8A196] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="match-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar club, año o país (ej. Boca, Milan, 1981)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#1A1917] border border-[#33302B] text-sm text-[#F4EFE6] placeholder:text-[#7D766B] focus:outline-none focus:border-[#9E7B3B]"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-[#D6CEBE] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyFinals}
                onChange={(e) => setOnlyFinals(e.target.checked)}
                className="accent-[#7C1D26] w-4 h-4"
              />
              <span>Solo finales</span>
            </label>

            <span className="text-xs font-mono text-[#9E7B3B] tabular-nums">
              {matches.length} {matches.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>
        </div>

        {/* Matches Table or Empty State */}
        {matches.length === 0 ? (
          <div className="p-10 text-center bg-[#1A1917] border border-[#2D2B27]">
            <p className="font-serif text-xl text-[#F4EFE6] mb-2">
              No se encontraron enfrentamientos con ese criterio
            </p>
            <p className="text-sm text-[#A8A196] mb-5">
              Prueba limpiando la búsqueda o cambiando de formato de competición.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOnlyFinals(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restablecer filtros</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#2D2B27] bg-[#1A1917]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2D2B27] text-[11px] font-mono uppercase tracking-wider text-[#9E7B3B] bg-[#161513]">
                  <th className="py-3 px-4">Año</th>
                  <th className="py-3 px-4">Instancia</th>
                  <th className="py-3 px-4">Representante CONMEBOL</th>
                  <th className="py-3 px-4">Marcador</th>
                  <th className="py-3 px-4">Representante UEFA</th>
                  <th className="py-3 px-4">Ganador</th>
                  <th className="py-3 px-4">Sede y contexto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262420] text-sm">
                {matches.map((m) => (
                  <tr key={m.id} className="hover:bg-[#201F1C] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-semibold tabular-nums text-[#F4EFE6]">
                      {m.year}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#B5AEA2] whitespace-nowrap">
                      {m.stage}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <CountryFlag country={m.saCountry} />
                        <span className="font-medium text-[#F4EFE6]">{m.saClub}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#E3DAC9] whitespace-nowrap">
                      {m.scoreLabel}
                    </td>
                    <td className="py-3.5 px-4 text-[#D6CEBE]">
                      {m.uefaClub}{' '}
                      <span className="text-xs text-[#8D867B]">({m.uefaCountry})</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-mono font-semibold ${
                          m.winnerConfed === 'CONMEBOL' ? 'text-[#E5A91A]' : 'text-[#B5AEA2]'
                        }`}
                      >
                        {m.winnerConfed}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#A8A196] max-w-xs">
                      <span className="text-[#D6CEBE]">{m.venue}</span>
                      {m.note ? ` · ${m.note}` : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
