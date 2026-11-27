import React, { useState, useMemo } from 'react';
import { Link2, Search, RotateCcw } from 'lucide-react';
import { LIBERTADORES_EDITIONS } from '../data/libertadoresChampions';
import { filterLibertadores, getClubTitleLeaderboard } from '../utils/analysis';
import { CountryFlag } from './ClubShield';

interface LibertadoresArchiveSectionProps {
  onCopySectionLink: (sectionId: string) => void;
}

const FEATURED_CLUBS = new Set(['Independiente', 'Boca Juniors', 'Peñarol', 'Flamengo']);

export const LibertadoresArchiveSection: React.FC<LibertadoresArchiveSectionProps> = ({
  onCopySectionLink,
}) => {
  const [country, setCountry] = useState('all');
  const [decade, setDecade] = useState('all');
  const [query, setQuery] = useState('');

  const leaderboard = useMemo(() => getClubTitleLeaderboard(LIBERTADORES_EDITIONS), []);

  const filteredEditions = useMemo(
    () =>
      filterLibertadores(LIBERTADORES_EDITIONS, {
        country,
        decade,
        query,
      }),
    [country, decade, query]
  );

  const countries = useMemo(() => {
    const set = new Set<string>();
    LIBERTADORES_EDITIONS.forEach((ed) => {
      if (ed.championCountry !== 'Por definir') set.add(ed.championCountry);
    });
    return Array.from(set).sort();
  }, []);

  return (
    <section
      id="libertadores-archivo"
      className="bg-[#F4EFE6] text-[#1A1917] py-16 sm:py-24 border-b border-[#D6CEBE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D6CEBE]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7C1D26] mb-2">
              07 · Los Campeones de América (1960–2026)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Archivo completo de la Copa Libertadores
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onCopySectionLink('libertadores-archivo')}
            aria-label="Copiar enlace del Archivo de Copa Libertadores"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1A1917] transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar enlace</span>
          </button>
        </div>

        {/* Historical Club Title Leaderboard (Independiente, Boca, Peñarol, Flamengo highlighted alongside all winners) */}
        <div className="mb-10 bg-[#FBF9F5] border border-[#D6CEBE] p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
              Palmarés histórico por club (1960–2025)
            </h3>
            <span className="text-xs font-mono text-[#57524A]">
              Haga clic en un club para filtrar la tabla inferior
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {leaderboard.slice(0, 12).map((item) => {
              const isFeatured = FEATURED_CLUBS.has(item.club);
              const pct = Math.round((item.titles / 7) * 100);
              return (
                <button
                  key={item.club}
                  type="button"
                  onClick={() => setQuery(item.club)}
                  className="text-left group py-1.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="flex items-center gap-2">
                      <CountryFlag country={item.country} />
                      <span
                        className={`font-medium group-hover:text-[#7C1D26] transition-colors ${
                          isFeatured ? 'text-[#7C1D26] font-semibold' : 'text-[#1A1917]'
                        }`}
                      >
                        {item.club}
                      </span>
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-[#1A1917]">
                      {item.titles}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#EAE3D5]">
                    <div
                      className={`h-full transition-colors ${
                        isFeatured ? 'bg-[#7C1D26]' : 'bg-[#3A3732] group-hover:bg-[#7C1D26]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6">
          <div className="sm:col-span-5 relative">
            <label htmlFor="lib-search" className="sr-only">
              Buscar club campeón, subcampeón o año
            </label>
            <Search
              className="w-4 h-4 text-[#57524A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="lib-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar club o año (ej. Independiente, Flamengo, 1981)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FBF9F5] border border-[#CFC5B3] text-sm text-[#1A1917] placeholder:text-[#7D766B] focus:outline-none focus:border-[#7C1D26]"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="lib-country" className="sr-only">
              Filtrar por país campeón
            </label>
            <select
              id="lib-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#FBF9F5] border border-[#CFC5B3] text-sm text-[#1A1917] focus:outline-none focus:border-[#7C1D26]"
            >
              <option value="all">Todos los países campeones</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="lib-decade" className="sr-only">
              Filtrar por década
            </label>
            <select
              id="lib-decade"
              value={decade}
              onChange={(e) => setDecade(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#FBF9F5] border border-[#CFC5B3] text-sm text-[#1A1917] focus:outline-none focus:border-[#7C1D26]"
            >
              <option value="all">Todas las décadas</option>
              <option value="1960s">1960–1969</option>
              <option value="1970s">1970–1979</option>
              <option value="1980s">1980–1989</option>
              <option value="1990s">1990–1999</option>
              <option value="2000s">2000–2009</option>
              <option value="2010s">2010–2019</option>
              <option value="2020s">2020–2026</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
            <span className="text-xs font-mono text-[#57524A] tabular-nums">
              {filteredEditions.length} / {LIBERTADORES_EDITIONS.length}
            </span>
            {(country !== 'all' || decade !== 'all' || query !== '') && (
              <button
                type="button"
                onClick={() => {
                  setCountry('all');
                  setDecade('all');
                  setQuery('');
                }}
                aria-label="Limpiar filtros de Libertadores"
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium bg-[#1A1917] text-[#F4EFE6] hover:bg-[#7C1D26] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Limpiar</span>
              </button>
            )}
          </div>
        </div>

        {/* Archive Table or Empty State */}
        {filteredEditions.length === 0 ? (
          <div className="p-10 text-center bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="font-serif text-xl text-[#1A1917] mb-2">
              No hay ediciones que coincidan con los filtros aplicados
            </p>
            <p className="text-sm text-[#57524A] mb-4">
              Verifique el nombre del club o restablezca el filtro de década y país.
            </p>
            <button
              type="button"
              onClick={() => {
                setCountry('all');
                setDecade('all');
                setQuery('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ver todas las ediciones</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#CFC5B3] bg-[#FBF9F5] max-h-[540px] overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-[#EAE3D5] border-b border-[#CFC5B3] text-[11px] font-mono uppercase tracking-wider text-[#45413B]">
                <tr>
                  <th className="py-3 px-4">Año</th>
                  <th className="py-3 px-4">Campeón</th>
                  <th className="py-3 px-4">País</th>
                  <th className="py-3 px-4">N.º título</th>
                  <th className="py-3 px-4">Subcampeón</th>
                  <th className="py-3 px-4">Proyección intercontinental / mundial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9] text-sm">
                {filteredEditions.map((ed) => {
                  const isFeatured = FEATURED_CLUBS.has(ed.champion);
                  return (
                    <tr
                      key={ed.year}
                      className={`hover:bg-[#F0E9DC] transition-colors ${
                        isFeatured ? 'bg-[#FBF7F0]' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-semibold tabular-nums text-[#1A1917]">
                        {ed.year}
                      </td>
                      <td className="py-3 px-4 font-medium">
                        <span className={isFeatured ? 'text-[#7C1D26] font-semibold' : 'text-[#1A1917]'}>
                          {ed.champion}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#45413B]">
                        <div className="flex items-center gap-2">
                          <CountryFlag country={ed.championCountry} />
                          <span>{ed.championCountry}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#45413B]">
                        {ed.titleNumberForClub > 0 ? `${ed.titleNumberForClub}.º` : '—'}
                      </td>
                      <td className="py-3 px-4 text-[#2D2A26]">
                        {ed.runnerUp}{' '}
                        <span className="text-xs text-[#6B655B]">({ed.runnerUpCountry})</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#45413B]">
                        {ed.internationalOutcome}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
