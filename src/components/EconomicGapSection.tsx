import React, { useState } from 'react';
import { Link2, Info } from 'lucide-react';
import { ECONOMIC_BENCHMARKS, STRUCTURAL_DIMENSIONS } from '../data/economicData';
import { EDITORIAL_IMAGES } from '../assets/editorialImages';
import { EditorialImage } from './EditorialImage';

interface EconomicGapSectionProps {
  onCopySectionLink: (sectionId: string) => void;
}

type MetricView = 'revenue' | 'squad_value';

export const EconomicGapSection: React.FC<EconomicGapSectionProps> = ({
  onCopySectionLink,
}) => {
  const [metricView, setMetricView] = useState<MetricView>('revenue');

  const maxScale = metricView === 'revenue' ? 1200 : 1350;

  return (
    <section
      id="desigualdad-economica"
      className="bg-[#141413] text-[#F4EFE6] py-16 sm:py-24 border-b border-[#2B2925]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#2B2925]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9E7B3B] mb-2">
              08 · La Desigualdad Económica
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
              Ingresos operativos, valor de plantillas y asimetría estructural
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onCopySectionLink('desigualdad-economica')}
            aria-label="Copiar enlace de la sección Desigualdad Económica"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5AEA2] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copiar enlace</span>
          </button>
        </div>

        {/* Strict Separation Notice: Official Revenue vs. Estimated Squad Market Value */}
        <div className="mb-8 p-4 sm:p-5 bg-[#1A1917] border border-[#34312C] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#9E7B3B] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#D6CEBE] leading-relaxed">
            <strong className="text-[#F4EFE6]">Distinción metodológica indispensable:</strong>{' '}
            Los <em>ingresos operativos anuales</em> (taquilla, derechos de TV y área comercial, excluyendo ventas de futbolistas) provienen de informes auditados como el Deloitte Football Money League. El <em>valor estimado de plantilla</em> es una tasación agregada de mercado (Transfermarkt) y no equivale al presupuesto ni a la liquidez real de un club. Cuando un club sudamericano no integra el Top 30 público de Deloitte, se señala explícitamente la ausencia de dato comparable.
          </p>
        </div>

        {/* Chart + European Mega-Stadium Photo Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 bg-[#1A1917] border border-[#2D2B27] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#F4EFE6]">
                  {metricView === 'revenue'
                    ? 'Ingresos operativos anuales (millones de €)'
                    : 'Valoración estimada de mercado de plantillas (millones de €)'}
                </h3>
                <p className="text-xs text-[#A8A196] mt-0.5">
                  {metricView === 'revenue'
                    ? 'Fuente: Deloitte Football Money League (ediciones 2025/2026).'
                    : 'Fuente: Estimaciones de mercado 2025/2026 (no representa presupuesto oficial).'}
                </p>
              </div>

              <div className="inline-flex border border-[#33302B] bg-[#141413] p-0.5">
                <button
                  type="button"
                  onClick={() => setMetricView('revenue')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    metricView === 'revenue'
                      ? 'bg-[#7C1D26] text-[#F4EFE6]'
                      : 'text-[#B5AEA2] hover:text-[#F4EFE6]'
                  }`}
                >
                  Ingresos reales (Deloitte)
                </button>
                <button
                  type="button"
                  onClick={() => setMetricView('squad_value')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    metricView === 'squad_value'
                      ? 'bg-[#7C1D26] text-[#F4EFE6]'
                      : 'text-[#B5AEA2] hover:text-[#F4EFE6]'
                  }`}
                >
                  Valor estimado plantilla
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {ECONOMIC_BENCHMARKS.map((item) => {
                const value =
                  metricView === 'revenue'
                    ? item.operatingRevenueEurM
                    : item.estimatedSquadValueEurM;
                const pct = value !== null ? Math.min(100, Math.round((value / maxScale) * 100)) : 0;

                return (
                  <div key={item.club} className="pb-4 border-b border-[#262420] last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <span className="text-sm font-medium text-[#F4EFE6]">
                        {item.club}{' '}
                        <span className="text-xs font-mono text-[#9E7B3B]">
                          ({item.region} · {item.country})
                        </span>
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#E5A91A]">
                        {value !== null ? `€${value.toLocaleString('es-ES')}M` : 'Sin dato en Top 30'}
                      </span>
                    </div>

                    {value !== null ? (
                      <div className="w-full h-3 bg-[#262420] mb-2">
                        <div
                          className={`h-full transition-all duration-300 ${
                            item.region === 'UEFA' ? 'bg-[#6E7A8A]' : 'bg-[#7C1D26]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    ) : (
                      <div className="w-full py-1.5 px-3 bg-[#141413] border border-dashed border-[#34312C] text-[11px] font-mono text-[#A8A196] mb-2">
                        Fuera del Top 30 de Deloitte — dato homogéneo no publicado en el informe
                      </div>
                    )}

                    <p className="text-xs text-[#A8A196] leading-relaxed">
                      <span className="text-[#C7C0B3]">
                        {metricView === 'revenue' ? item.revenuePeriod : item.squadValuePeriod}:
                      </span>{' '}
                      {item.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <EditorialImage
              src={EDITORIAL_IMAGES.europeanArena}
              alt="Interior nocturno de un megaestadio europeo contemporáneo con palcos corporativos y estructura de acero"
              figureNumber="Fig. 4"
              caption="La monetización global de estadios multifuncionales y derechos audiovisuales en euros amplió la brecha desde fines de los años noventa."
              aspectClass="aspect-[16/9]"
            />

            <div className="p-5 bg-[#1A1917] border border-[#2D2B27]">
              <h3 className="font-serif text-lg font-semibold text-[#F4EFE6] mb-2">
                El «techo de cristal» de Flamengo y el contraste argentino
              </h3>
              <p className="text-xs sm:text-sm text-[#C7C0B3] leading-relaxed">
                Flamengo demostró que una gestión ordenada en el mayor mercado demográfico sudamericano permite superar los €200 millones de ingresos anuales e ingresar en el Top 30 mundial de Deloitte (puesto #29). Sin embargo, esa cifra sigue siendo inferior en más de cinco veces al ingreso del Real Madrid (€1.161M), mientras los clubes argentinos y uruguayos ven erosionados sus presupuestos en divisas por el tipo de cambio.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Structural Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STRUCTURAL_DIMENSIONS.map((dim) => (
            <div key={dim.id} className="p-6 bg-[#1A1917] border border-[#2D2B27]">
              <h3 className="font-serif text-xl font-semibold text-[#F4EFE6] mb-4">
                {dim.title}
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="pb-3 border-b border-[#262420]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9E7B3B] mb-1">
                    Modelo élite UEFA
                  </p>
                  <p className="text-[#D6CEBE] leading-relaxed">{dim.europeanModel}</p>
                </div>
                <div className="pb-3 border-b border-[#262420]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7C1D26] mb-1">
                    Realidad CONMEBOL
                  </p>
                  <p className="text-[#D6CEBE] leading-relaxed">{dim.southAmericanModel}</p>
                </div>
                <p className="text-xs text-[#A8A196] italic">{dim.evidenceNote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
