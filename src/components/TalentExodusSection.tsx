import React, { useState, useMemo } from 'react';
import { Link2, Search, RotateCcw, User } from 'lucide-react';
import {
  COUNTRY_EXPORT_STANDINGS,
  EXPORT_ERA_TRENDS,
  TALENT_PROFILES,
  TalentEra,
} from '../data/talentExodus';
import { computeAverageDepartureAge, filterTalents } from '../utils/analysis';
import { EDITORIAL_IMAGES } from '../assets/editorialImages';
import { CountryFlag } from './ClubShield';
import { EditorialImage } from './EditorialImage';

interface TalentExodusSectionProps {
  onCopySectionLink: (sectionId: string) => void;
}

export const TalentExodusSection: React.FC<TalentExodusSectionProps> = ({
  onCopySectionLink,
}) => {
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [eraFilter, setEraFilter] = useState<TalentEra | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>('vinicius');

  const filteredPlayers = useMemo(
    () =>
      filterTalents(TALENT_PROFILES, {
        country: countryFilter,
        era: eraFilter,
        query,
      }),
    [countryFilter, eraFilter, query]
  );

  const activePlayer =
    filteredPlayers.find((p) => p.id === selectedPlayerId) ??
    filteredPlayers[0] ??
    TALENT_PROFILES[0];

  const avgFilteredAge = useMemo(
    () => computeAverageDepartureAge(filteredPlayers),
    [filteredPlayers]
  );

  return (
    <section
      id="fuga-talentos"
      className="bg-[#141413] text-[#F4EFE6] py-16 sm:py-24 border-b border-[#2B2925]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#2B2925]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9E7B3B] mb-2">
              06 · La Fuga de Talentos: Las Joyas que se Van
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
              Descapitalización deportiva y exportación juvenil hacia Europa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onCopySectionLink('fuga-talentos')}
            aria-label="Copiar enlace de la sección Fuga de Talentos"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5AEA2] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar enlace</span>
          </button>
        </div>

        {/* Documentary Intro + CIES Export Visual Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
          <div className="lg:col-span-5">
            <EditorialImage
              src={EDITORIAL_IMAGES.academyDawn}
              alt="Jóvenes futbolistas sudamericanos entrenando al amanecer en una cancha urbana"
              figureNumber="Fig. 3"
              caption="El tránsito del potrero y las divisiones formativas a los clubes europeos se ha comprimido hasta los 18 años reglamentarios."
              aspectClass="aspect-[4/3]"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#C7C0B3]">
              Cuando un club sudamericano vende a su mejor talento antes de que dispute dos ediciones completas de la Copa Libertadores, transforma su ingreso de caja en el corto plazo pero pierde el pico competitivo de sus futbolistas para enfrentar a Europa.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {/* Era Age Trend Chart */}
            <div className="p-5 sm:p-6 bg-[#1A1917] border border-[#2D2B27]">
              <h3 className="font-serif text-xl text-[#F4EFE6] mb-1">
                Evolución de la edad de partida en casos emblemáticos
              </h3>
              <p className="text-xs text-[#A8A196] mb-5">
                Edad promedio de salida en nuestra muestra histórica por etapa (sin cifras de traspaso no verificadas).
              </p>

              <div className="space-y-4">
                {EXPORT_ERA_TRENDS.map((trend) => {
                  const pct = Math.min(100, Math.round((trend.avgSampleAge / 30) * 100));
                  return (
                    <div key={trend.era}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-1.5">
                        <span className="font-medium text-[#F4EFE6]">{trend.label}</span>
                        <span className="font-mono text-[#E5A91A] tabular-nums">
                          {trend.typicalAgeRange}
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-[#262420] mb-1.5">
                        <div
                          className="h-full bg-[#7C1D26]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#A8A196]">{trend.structuralDriver}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Country Export Standings (CIES Football Observatory) */}
            <div className="p-5 sm:p-6 bg-[#1A1917] border border-[#2D2B27]">
              <h3 className="font-serif text-xl text-[#F4EFE6] mb-1">
                Exportación por país de origen (CIES Football Observatory)
              </h3>
              <p className="text-xs text-[#A8A196] mb-4">
                Brasil y Argentina figuran de manera sostenida entre los tres mayores exportadores globales de futbolistas profesionales.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COUNTRY_EXPORT_STANDINGS.map((item) => (
                  <div key={item.country} className="p-3.5 bg-[#141413] border border-[#2A2824]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <CountryFlag country={item.country} />
                      <span className="font-medium text-sm text-[#F4EFE6]">{item.country}</span>
                    </div>
                    <p className="text-xs font-mono text-[#9E7B3B] mb-1">{item.ciesGlobalRankNote}</p>
                    <p className="text-xs text-[#B5AEA2] leading-relaxed">{item.expatriateScaleNote}</p>
                    <p className="text-[11px] text-[#8D867B] mt-2">
                      Destinos principales: {item.primaryEuropeanGateways}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Player Explorer */}
        <div className="pt-8 border-t border-[#2B2925]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F4EFE6]">
                Explorador interactivo de trayectorias (1982–2025)
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A196] mt-1">
                Filtre por país, etapa o futbolista para inspeccionar su ficha completa.{' '}
                {filteredPlayers.length > 0 && (
                  <span className="font-mono text-[#E5A91A] tabular-nums">
                    Edad promedio en selección actual: {avgFilteredAge} años.
                  </span>
                )}
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
              <div className="relative">
                <label htmlFor="talent-search" className="sr-only">
                  Buscar futbolista, club formador o destino
                </label>
                <Search
                  className="w-3.5 h-3.5 text-[#A8A196] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="talent-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar futbolista o club..."
                  className="w-48 pl-8 pr-3 py-2 text-xs bg-[#1A1917] border border-[#33302B] text-[#F4EFE6] placeholder:text-[#7D766B] focus:outline-none focus:border-[#9E7B3B]"
                />
              </div>

              <label htmlFor="talent-country-filter" className="sr-only">
                Filtrar por nacionalidad
              </label>
              <select
                id="talent-country-filter"
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="px-3 py-2 text-xs bg-[#1A1917] border border-[#33302B] text-[#F4EFE6] focus:outline-none focus:border-[#9E7B3B]"
              >
                <option value="all">Todos los países</option>
                <option value="Argentina">Argentina</option>
                <option value="Brasil">Brasil</option>
                <option value="Uruguay">Uruguay</option>
                <option value="Colombia">Colombia</option>
                <option value="Ecuador">Ecuador</option>
              </select>

              <label htmlFor="talent-era-filter" className="sr-only">
                Filtrar por etapa
              </label>
              <select
                id="talent-era-filter"
                value={eraFilter}
                onChange={(e) => setEraFilter(e.target.value as TalentEra | 'all')}
                className="px-3 py-2 text-xs bg-[#1A1917] border border-[#33302B] text-[#F4EFE6] focus:outline-none focus:border-[#9E7B3B]"
              >
                <option value="all">Todas las etapas</option>
                <option value="1960-1994">1960–1994</option>
                <option value="1995-2009">1995–2009</option>
                <option value="2010-2026">2010–2026</option>
              </select>
            </div>
          </div>

          {filteredPlayers.length === 0 ? (
            <div className="p-8 text-center bg-[#1A1917] border border-[#2D2B27]">
              <p className="font-serif text-lg text-[#F4EFE6] mb-2">
                Sin coincidencias en el archivo de futbolistas
              </p>
              <button
                type="button"
                onClick={() => {
                  setCountryFilter('all');
                  setEraFilter('all');
                  setQuery('');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs bg-[#7C1D26] text-[#F4EFE6] hover:bg-[#93232E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mostrar todos</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Selectable Player List */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[520px] overflow-y-auto pr-1">
                {filteredPlayers.map((player) => {
                  const selected = player.id === activePlayer.id;
                  return (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => setSelectedPlayerId(player.id)}
                      className={`p-3.5 text-left border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        selected
                          ? 'bg-[#7C1D26] border-[#7C1D26] text-[#F4EFE6]'
                          : 'bg-[#1A1917] border-[#2C2A26] text-[#D6CEBE] hover:border-[#9E7B3B]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <CountryFlag country={player.nationality} />
                          <span className="font-medium text-sm truncate text-[#F4EFE6]">
                            {player.name}
                          </span>
                        </div>
                        <p className={`text-xs truncate ${selected ? 'text-[#F4EFE6]/85' : 'text-[#A8A196]'}`}>
                          {player.academyClub} → {player.firstEuropeanClub}
                        </p>
                      </div>
                      <span className="font-mono text-xs tabular-nums shrink-0 font-semibold text-[#E5A91A]">
                        {player.ageAtDeparture} años
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detailed Player Dossier Card */}
              <div className="lg:col-span-7 bg-[#1A1917] border border-[#34312C] p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6 pb-6 mb-6 border-b border-[#2C2A26]">
                  {/* Archival Photographic/Editorial Portrait Plate (zero external broken URLs) */}
                  <div className="w-28 h-36 sm:w-32 sm:h-40 shrink-0 bg-gradient-to-b from-[#26231F] to-[#121211] border border-[#3E3A33] flex flex-col items-center justify-between p-3 text-center">
                    <span className="text-[10px] font-mono tracking-widest text-[#9E7B3B]">
                      {activePlayer.archivalCode}
                    </span>
                    <User className="w-12 h-12 text-[#D6CEBE]/70 stroke-[1.25]" aria-hidden="true" />
                    <span className="text-[10px] font-mono text-[#A8A196]">
                      Salida: {activePlayer.ageAtDeparture} años
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#9E7B3B] mb-1.5">
                      <CountryFlag country={activePlayer.nationality} />
                      <span>{activePlayer.nationality}</span>
                      <span aria-hidden="true">·</span>
                      <span>Etapa {activePlayer.era}</span>
                    </div>
                    <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F4EFE6] mb-3">
                      {activePlayer.name}
                    </h4>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                      <div>
                        <dt className="text-[#8D867B] uppercase font-mono">Club de formación</dt>
                        <dd className="text-[#F4EFE6] font-medium mt-0.5">{activePlayer.academyClub}</dd>
                      </div>
                      <div>
                        <dt className="text-[#8D867B] uppercase font-mono">Edad aproximada al salir</dt>
                        <dd className="text-[#E5A91A] font-mono font-semibold tabular-nums mt-0.5">
                          {activePlayer.ageAtDeparture} años (en {activePlayer.departureYear})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#8D867B] uppercase font-mono">Primer destino europeo</dt>
                        <dd className="text-[#F4EFE6] font-medium mt-0.5">
                          {activePlayer.firstEuropeanClub} ({activePlayer.europeanCountry})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#8D867B] uppercase font-mono">Copa Libertadores (Mayores)</dt>
                        <dd className="text-[#D6CEBE] mt-0.5">
                          {activePlayer.playedLibertadoresSenior
                            ? 'Disputó el torneo antes de partir'
                            : 'Emigró antes de disputarla'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-[#9E7B3B] mb-1">
                      Trayectoria posterior en la élite
                    </h5>
                    <p className="text-[#E3DAC9]">{activePlayer.subsequentCareer}</p>
                  </div>
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-[#9E7B3B] mb-1">
                      Contexto de la transferencia
                    </h5>
                    <p className="text-[#C7C0B3]">{activePlayer.transferContext}</p>
                  </div>
                  <p className="text-[11px] text-[#8D867B] pt-3 border-t border-[#2A2824]">
                    Nota editorial: Se omiten montos económicos no auditados directamente en balances oficiales para preservar el rigor documental.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
