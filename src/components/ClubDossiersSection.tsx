import React, { useState } from 'react';
import { Link2, Printer } from 'lucide-react';
import { CLUB_DOSSIERS, ProtagonistClubId } from '../data/clubDossiers';
import { ClubShield, CountryFlag } from './ClubShield';

interface ClubDossiersSectionProps {
  onCopySectionLink: (sectionId: string) => void;
}

export const ClubDossiersSection: React.FC<ClubDossiersSectionProps> = ({
  onCopySectionLink,
}) => {
  const [selectedClubId, setSelectedClubId] = useState<ProtagonistClubId>('boca');
  const activeClub = CLUB_DOSSIERS.find((c) => c.id === selectedClubId) ?? CLUB_DOSSIERS[0];

  const handlePrintDossier = () => {
    window.print();
  };

  return (
    <section
      id="protagonistas"
      className="bg-[#F4EFE6] text-[#1A1917] py-16 sm:py-24 border-b border-[#D6CEBE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#D6CEBE]">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#7C1D26] mb-2">
              05 · Los Grandes Protagonistas
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Cuatro expedientes sobre grandeza histórica y realidad contemporánea
            </h2>
          </div>
          <div className="flex items-center gap-4 no-print">
            <button
              type="button"
              onClick={handlePrintDossier}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1917] border border-[#CFC5B3] bg-[#FBF9F5] px-3 py-1.5 hover:border-[#7C1D26] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Imprimir ficha</span>
            </button>
            <button
              type="button"
              onClick={() => onCopySectionLink('protagonistas')}
              aria-label="Copiar enlace de la sección Los Grandes Protagonistas"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1A1917] transition-colors cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar enlace</span>
            </button>
          </div>
        </div>

        {/* 4 Protagonist Selector Tabs */}
        <div
          role="tablist"
          aria-label="Seleccionar expediente de club"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10 no-print"
        >
          {CLUB_DOSSIERS.map((club) => {
            const active = club.id === selectedClubId;
            return (
              <button
                key={club.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedClubId(club.id)}
                className={`p-4 flex items-center gap-3.5 text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A1917] text-[#F4EFE6] border-[#1A1917]'
                    : 'bg-[#FBF9F5] text-[#1A1917] border-[#D6CEBE] hover:border-[#7C1D26]'
                }`}
              >
                <ClubShield clubId={club.id} size={42} />
                <div className="min-w-0">
                  <span className="block font-serif text-base font-semibold truncate">
                    {club.name}
                  </span>
                  <span
                    className={`block text-[11px] font-mono tabular-nums mt-0.5 truncate ${
                      active ? 'text-[#E5A91A]' : 'text-[#57524A]'
                    }`}
                  >
                    {club.libertadoresTitles} Lib. · {club.intercontinentalTitles} Interc.
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Full Club Dossier Sheet */}
        <article className="bg-[#FBF9F5] border border-[#CFC5B3] p-6 sm:p-10">
          {/* Dossier Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#E2DACB]">
            <div className="flex items-start sm:items-center gap-5">
              <ClubShield clubId={activeClub.id} size={72} />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#57524A] mb-1.5">
                  <CountryFlag country={activeClub.country} />
                  <span>{activeClub.country}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeClub.city}</span>
                  <span aria-hidden="true">·</span>
                  <span>Fundado en {activeClub.founded}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
                  {activeClub.name}
                </h3>
                <p className="text-sm sm:text-base font-serif italic text-[#7C1D26] mt-1">
                  {activeClub.editorialSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#E2DACB]">
              <div>
                <p className="font-mono text-3xl font-semibold text-[#1A1917] tabular-nums">
                  {activeClub.libertadoresTitles}
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
                  Libertadores
                </p>
              </div>
              <div className="h-10 w-px bg-[#D6CEBE]" aria-hidden="true" />
              <div>
                <p className="font-mono text-3xl font-semibold text-[#7C1D26] tabular-nums">
                  {activeClub.intercontinentalTitles}
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#57524A]">
                  Intercontinental
                </p>
              </div>
            </div>
          </div>

          {/* Narrative + Contemporary Contrast Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <div className="lg:col-span-6 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#7C1D26]">
                Trayectoria internacional y consagraciones
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D2A26]">
                {activeClub.historicalNarrative}
              </p>
              <p className="text-xs leading-relaxed text-[#57524A] pt-2 border-t border-[#EAE3D5]">
                <strong className="text-[#1A1917]">Mundial de Clubes / Formato actual:</strong>{' '}
                {activeClub.cwcParticipationSummary}
              </p>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#F4EFE6] border border-[#D6CEBE] space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#1A1917]">
                Contraste: grandeza histórica vs. escenario contemporáneo
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D2A26]">
                {activeClub.contemporaryContrast}
              </p>
            </div>
          </div>

          {/* European Clashes + Club Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#E2DACB]">
            <div className="lg:col-span-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#57524A] mb-4">
                Enfrentamientos oficiales frente a clubes europeos
              </h4>
              <div className="border border-[#D6CEBE] bg-white overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E2DACB] text-[11px] font-mono uppercase tracking-wider text-[#57524A] bg-[#F4EFE6]">
                      <th className="py-2.5 px-3">Año</th>
                      <th className="py-2.5 px-3">Torneo</th>
                      <th className="py-2.5 px-3">Rival UEFA</th>
                      <th className="py-2.5 px-3">Marcador</th>
                      <th className="py-2.5 px-3">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE8DA]">
                    {activeClub.europeanClashes.map((clash, idx) => (
                      <tr key={`${clash.year}-${clash.opponent}-${idx}`}>
                        <td className="py-2.5 px-3 font-mono tabular-nums font-medium">{clash.year}</td>
                        <td className="py-2.5 px-3 text-xs text-[#45413B]">{clash.tournament}</td>
                        <td className="py-2.5 px-3 font-medium text-[#1A1917]">{clash.opponent}</td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-xs">{clash.score}</td>
                        <td className="py-2.5 px-3 text-xs font-mono font-semibold">
                          <span
                            className={
                              clash.outcome === 'Victoria'
                                ? 'text-[#14532D]'
                                : clash.outcome === 'Empate'
                                ? 'text-[#78350F]'
                                : 'text-[#7C1D26]'
                            }
                          >
                            {clash.outcome}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#57524A] mb-4">
                Cronología institucional del club
              </h4>
              <ol className="space-y-4">
                {activeClub.timeline.map((step) => (
                  <li key={step.year} className="pb-4 border-b border-[#E8E1D3] last:border-b-0 last:pb-0">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="font-mono text-xs font-semibold text-[#7C1D26] tabular-nums">
                        {step.year}
                      </span>
                      <h5 className="font-serif text-base font-semibold text-[#1A1917]">
                        {step.headline}
                      </h5>
                    </div>
                    <p className="text-xs sm:text-sm text-[#45413B] leading-relaxed">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
