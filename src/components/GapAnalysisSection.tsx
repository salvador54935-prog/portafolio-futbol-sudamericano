import React, { useState, useMemo } from 'react';
import { Link2, AlertCircle } from 'lucide-react';
import {
  COMPETITION_LABELS,
  CompetitionType,
  EraId,
  HISTORICAL_MATCHES,
} from '../data/historicalMatches';
import { computeEraStats, filterMatches } from '../utils/analysis';

interface GapAnalysisSectionProps {
  onCopySectionLink: (sectionId: string) => void;
}

const ERA_OPTIONS: { id: EraId | 'all'; label: string; subtitle: string }[] = [
  { id: 'all', label: 'Todo el periodo (1960–2026)', subtitle: 'Serie completa' },
  { id: '1960-1994', label: '1960–1994', subtitle: 'Dominio histórico' },
  { id: '1995-2009', label: '1995–2009', subtitle: 'Era post-Bosman' },
  { id: '2010-2026', label: '2010–2026', subtitle: 'Etapa reciente' },
];

export const GapAnalysisSection: React.FC<GapAnalysisSectionProps> = ({
  onCopySectionLink,
}) => {
  const [selectedEra, setSelectedEra] = useState<EraId | 'all'>('all');
  const [selectedComp, setSelectedComp] = useState<CompetitionType | 'all'>('all');

  const filtered = useMemo(
    () =>
      filterMatches(HISTORICAL_MATCHES, {
        era: selectedEra,
        competition: selectedComp,
      }),
    [selectedEra, selectedComp]
  );

  const activeStats = useMemo(() => computeEraStats(filtered), [filtered]);

  // Era-by-era breakdown for dynamic visual chart (responds to competition filter)
  const eraComparison = useMemo(() => {
    const eras: { id: EraId; label: string }[] = [
      { id: '1960-1994', label: '1960–1994' },
      { id: '1995-2009', label: '1995–2009' },
      { id: '2010-2026', label: '2010–2026' },
    ];
    return eras.map((e) => {
      const subset = filterMatches(HISTORICAL_MATCHES, {
        era: e.id,
        competition: selectedComp,
      });
      return {
        ...e,
        stats: computeEraStats(subset),
      };
    });
  }, [selectedComp]);

  return (
    <section
      id="la-brecha"
      className="bg-[#F4EFE6] text-[#1A1917] py-16 sm:py-24 border-b border-[#D6CEBE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D6CEBE]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7C1D26] mb-2">
              03 · La Brecha: Antes y Después
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Cómo cambió el equilibrio deportivo entre Sudamérica y Europa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onCopySectionLink('la-brecha')}
            aria-label="Copiar enlace de la sección La Brecha"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1A1917] transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar enlace</span>
          </button>
        </div>

        {/* Methodological warning separating formats */}
        <div className="mb-8 p-4 sm:p-5 bg-[#EAE3D5] border border-[#CFC5B3] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#7C1D26] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm leading-relaxed text-[#2D2A26]">
            <strong className="font-semibold text-[#1A1917]">Criterio comparativo:</strong>{' '}
            Los registros agrupan únicamente enfrentamientos directos oficiales entre clubes de CONMEBOL y UEFA en torneos intercontinentales o mundiales. La Copa Intercontinental (final directa, 1960–2004), el Mundial de Clubes FIFA (7 equipos, 2000–2023), la nueva Intercontinental FIFA (2024+) y el Mundial Ampliado (32 equipos, 2025) tienen formatos distintos y pueden aislarse con el selector inferior.
          </div>
        </div>

        {/* Interactive Era + Format Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-wider text-[#57524A] mb-2.5">
              Filtrar por etapa histórica
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ERA_OPTIONS.map((opt) => {
                const active = selectedEra === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedEra(opt.id)}
                    aria-pressed={active}
                    className={`px-3 py-2.5 text-left border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1917] text-[#F4EFE6] border-[#1A1917]'
                        : 'bg-[#FBF9F5] text-[#2D2A26] border-[#CFC5B3] hover:border-[#7C1D26]'
                    }`}
                  >
                    <span className="block font-mono text-xs font-semibold tabular-nums whitespace-nowrap">
                      {opt.id === 'all' ? '1960–2026' : opt.label}
                    </span>
                    <span className={`block text-[11px] mt-0.5 truncate ${active ? 'text-[#C7C0B3]' : 'text-[#57524A]'}`}>
                      {opt.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <label
              htmlFor="gap-competition-select"
              className="block text-xs font-mono uppercase tracking-wider text-[#57524A] mb-2.5"
            >
              Filtrar por formato de competición
            </label>
            <select
              id="gap-competition-select"
              value={selectedComp}
              onChange={(e) => setSelectedComp(e.target.value as CompetitionType | 'all')}
              className="w-full h-[54px] px-3.5 bg-[#FBF9F5] text-[#1A1917] border border-[#CFC5B3] text-sm font-medium focus:outline-none focus:border-[#7C1D26]"
            >
              <option value="all">Todos los torneos oficiales CONMEBOL vs. UEFA</option>
              {(Object.keys(COMPETITION_LABELS) as CompetitionType[]).map((key) => (
                <option key={key} value={key}>
                  {COMPETITION_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Filtered KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
              Cruces analizados
            </p>
            <p className="font-mono text-2xl font-semibold text-[#1A1917] tabular-nums whitespace-nowrap mt-1">
              {activeStats.totalMatches}
            </p>
          </div>
          <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
              Victorias Sudamérica
            </p>
            <p className="font-mono text-2xl font-semibold text-[#14532D] tabular-nums whitespace-nowrap mt-1">
              {activeStats.saWins}
            </p>
          </div>
          <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
              Empates (90/120&apos;)
            </p>
            <p className="font-mono text-2xl font-semibold text-[#78350F] tabular-nums whitespace-nowrap mt-1">
              {activeStats.draws}
            </p>
          </div>
          <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
              Derrotas Sudamérica
            </p>
            <p className="font-mono text-2xl font-semibold text-[#7C1D26] tabular-nums whitespace-nowrap mt-1">
              {activeStats.saLosses}
            </p>
          </div>
          <div className="p-4 bg-[#FBF9F5] border border-[#D6CEBE]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
              Goles CONMEBOL / UEFA
            </p>
            <p className="font-mono text-2xl font-semibold text-[#1A1917] tabular-nums whitespace-nowrap mt-1">
              {activeStats.saGoals}–{activeStats.uefaGoals}
            </p>
          </div>
          <div className="p-4 bg-[#1A1917] text-[#F4EFE6] border border-[#1A1917]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#C7C0B3]">
              Finales ganadas (SA vs. EU)
            </p>
            <p className="font-mono text-2xl font-semibold text-[#E5A91A] tabular-nums whitespace-nowrap mt-1">
              {activeStats.saTitles} vs. {activeStats.uefaTitles}
            </p>
          </div>
        </div>

        {/* Dynamic Comparative Chart Across the Three Historical Eras */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
                  Porcentaje de victorias y finales ganadas por etapa
                </h3>
                <p className="text-xs text-[#57524A] mt-0.5">
                  Comparativa directa de rendimiento sudamericano frente a Europa ({selectedComp === 'all' ? 'todos los formatos' : COMPETITION_LABELS[selectedComp]}).
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#45413B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#1A1917] inline-block" aria-hidden="true" />
                  <span>% victorias</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#7C1D26] inline-block" aria-hidden="true" />
                  <span>% finales ganadas</span>
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {eraComparison.map(({ id, label, stats }) => {
                const isSelected = selectedEra === id;
                return (
                  <div
                    key={id}
                    className={`p-4 border transition-colors ${
                      isSelected ? 'border-[#7C1D26] bg-[#F4EFE6]' : 'border-[#E2DACB] bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                      <span className="font-mono text-sm font-semibold text-[#1A1917] tabular-nums">
                        {label}
                      </span>
                      <span className="text-xs font-mono text-[#57524A] tabular-nums">
                        {stats.totalMatches} cruces · {stats.saWins}G / {stats.draws}E / {stats.saLosses}P · Goles {stats.saGoals}:{stats.uefaGoals}
                      </span>
                    </div>

                    {stats.totalMatches === 0 ? (
                      <p className="text-xs italic text-[#736D63] py-2">
                        No se disputaron encuentros de este formato en esta etapa.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-[#45413B] mb-1">
                            <span>Victorias sudamericanas en serie/partido</span>
                            <span className="tabular-nums font-semibold">{stats.saWinRatePct}%</span>
                          </div>
                          <div className="w-full h-3 bg-[#EAE3D5] overflow-hidden">
                            <div
                              className="h-full bg-[#1A1917] transition-all duration-300"
                              style={{ width: `${stats.saWinRatePct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-[#45413B] mb-1">
                            <span>Títulos sobre finales disputadas ({stats.saTitles} de {stats.saTitles + stats.uefaTitles})</span>
                            <span className="tabular-nums font-semibold">
                              {stats.saTitles + stats.uefaTitles > 0 ? `${stats.saTitleRatePct}%` : 'Sin finales directas'}
                            </span>
                          </div>
                          <div className="w-full h-3 bg-[#EAE3D5] overflow-hidden">
                            <div
                              className="h-full bg-[#7C1D26] transition-all duration-300"
                              style={{
                                width: `${stats.saTitles + stats.uefaTitles > 0 ? stats.saTitleRatePct : 0}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contextual Analytical Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#FBF9F5] border border-[#D6CEBE]">
              <h3 className="font-serif text-xl font-semibold text-[#1A1917] mb-3">
                Lectura de las tres etapas
              </h3>
              <dl className="space-y-4 text-sm">
                <div className="pb-3 border-b border-[#E5DEC9]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#7C1D26] mb-1">
                    1960–1994 · Ventaja sudamericana (20–13 en títulos)
                  </dt>
                  <dd className="text-[#2D2A26] leading-relaxed">
                    Sudamérica anotó más goles en finales que Europa (58 a 50) y dominó tanto en series de ida y vuelta como en Tokio. La base de planteles estaba formada por internacionales en plenitud.
                  </dd>
                </div>
                <div className="pb-3 border-b border-[#E5DEC9]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#7C1D26] mb-1">
                    1995–2009 · Cambio de pendiente (5–10 en finales)
                  </dt>
                  <dd className="text-[#2D2A26] leading-relaxed">
                    Tras la Ley Bosman (1995), Europa toma la delantera en títulos, aunque clubes con bloques experimentados y técnicos estratégicos (Boca Juniors, São Paulo, Internacional, Estudiantes) todavía compiten de igual a igual.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#7C1D26] mb-1">
                    2010–2026 · Asimetría estructural con excepciones brasileñas
                  </dt>
                  <dd className="text-[#2D2A26] leading-relaxed">
                    En el Mundial tradicional (2010–2023) solo Corinthians (2012) venció a un campeón europeo y en seis ocasiones el representante de CONMEBOL cayó antes de la final. En 2025, la élite brasileña (Botafogo, Flamengo, Fluminense) volvió a ganar partidos aislados en fase de grupos y octavos, pero sin alcanzar el trofeo.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
