import {
  EraId,
  CompetitionType,
  IntercontinentalMatch,
} from '../data/historicalMatches';
import { LibertadoresEdition } from '../data/libertadoresChampions';
import { PlayerExportProfile, TalentEra } from '../data/talentExodus';

export interface EraAggregateStats {
  totalMatches: number;
  saWins: number;
  draws: number;
  saLosses: number;
  saTitles: number;
  uefaTitles: number;
  saGoals: number;
  uefaGoals: number;
  saWinRatePct: number;
  saTitleRatePct: number;
}

export function computeEraStats(matches: IntercontinentalMatch[]): EraAggregateStats {
  const totalMatches = matches.length;
  let saWins = 0;
  let draws = 0;
  let saLosses = 0;
  let saTitles = 0;
  let uefaTitles = 0;
  let saGoals = 0;
  let uefaGoals = 0;

  for (const m of matches) {
    if (m.saOutcome === 'win') saWins += 1;
    else if (m.saOutcome === 'draw') draws += 1;
    else saLosses += 1;

    if (m.isFinal) {
      if (m.winnerConfed === 'CONMEBOL') saTitles += 1;
      else uefaTitles += 1;
    }

    saGoals += m.saGoals;
    uefaGoals += m.uefaGoals;
  }

  const finalsCount = saTitles + uefaTitles;
  const saWinRatePct = totalMatches > 0 ? Math.round((saWins / totalMatches) * 100) : 0;
  const saTitleRatePct = finalsCount > 0 ? Math.round((saTitles / finalsCount) * 100) : 0;

  return {
    totalMatches,
    saWins,
    draws,
    saLosses,
    saTitles,
    uefaTitles,
    saGoals,
    uefaGoals,
    saWinRatePct,
    saTitleRatePct,
  };
}

export interface MatchFilterOptions {
  era?: EraId | 'all';
  competition?: CompetitionType | 'all';
  query?: string;
  onlyFinals?: boolean;
}

export function filterMatches(
  matches: IntercontinentalMatch[],
  options: MatchFilterOptions
): IntercontinentalMatch[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();

  return matches.filter((m) => {
    if (options.era && options.era !== 'all' && m.era !== options.era) return false;
    if (
      options.competition &&
      options.competition !== 'all' &&
      m.competition !== options.competition
    ) {
      return false;
    }
    if (options.onlyFinals && !m.isFinal) return false;
    if (normalizedQuery.length > 0) {
      const haystack = `${m.year} ${m.saClub} ${m.saCountry} ${m.uefaClub} ${m.uefaCountry} ${m.competitionLabel}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });
}

export interface LibertadoresFilterOptions {
  country?: string;
  decade?: string;
  query?: string;
}

export function getDecadeFromYear(year: number): string {
  const start = Math.floor(year / 10) * 10;
  return `${start}s`;
}

export function filterLibertadores(
  editions: LibertadoresEdition[],
  options: LibertadoresFilterOptions
): LibertadoresEdition[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const countryFilter = options.country ?? 'all';
  const decadeFilter = options.decade ?? 'all';

  return editions.filter((ed) => {
    if (countryFilter !== 'all' && ed.championCountry !== countryFilter) return false;
    if (decadeFilter !== 'all' && getDecadeFromYear(ed.year) !== decadeFilter) return false;
    if (normalizedQuery.length > 0) {
      const haystack = `${ed.year} ${ed.champion} ${ed.runnerUp} ${ed.championCountry} ${ed.runnerUpCountry}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });
}

export interface ClubTitleCount {
  club: string;
  country: string;
  titles: number;
  years: number[];
}

export function getClubTitleLeaderboard(
  editions: LibertadoresEdition[]
): ClubTitleCount[] {
  const map = new Map<string, ClubTitleCount>();

  for (const ed of editions) {
    if (ed.championCountry === 'Por definir') continue;
    const existing = map.get(ed.champion);
    if (existing) {
      existing.titles += 1;
      existing.years.push(ed.year);
    } else {
      map.set(ed.champion, {
        club: ed.champion,
        country: ed.championCountry,
        titles: 1,
        years: [ed.year],
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.titles !== a.titles) return b.titles - a.titles;
    return a.years[0] - b.years[0];
  });
}

export interface TalentFilterOptions {
  country?: string;
  era?: TalentEra | 'all';
  query?: string;
}

export function filterTalents(
  profiles: PlayerExportProfile[],
  options: TalentFilterOptions
): PlayerExportProfile[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const country = options.country ?? 'all';
  const era = options.era ?? 'all';

  return profiles.filter((p) => {
    if (country !== 'all' && p.nationality !== country) return false;
    if (era !== 'all' && p.era !== era) return false;
    if (normalizedQuery.length > 0) {
      const haystack = `${p.name} ${p.academyClub} ${p.firstEuropeanClub} ${p.nationality}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });
}

export function computeAverageDepartureAge(profiles: PlayerExportProfile[]): number {
  if (profiles.length === 0) return 0;
  const sum = profiles.reduce((acc, p) => acc + p.ageAtDeparture, 0);
  return Math.round((sum / profiles.length) * 10) / 10;
}

export function buildSectionShareUrl(origin: string, pathname: string, sectionId: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const cleanHash = sectionId.replace(/^#/, '');
  return `${cleanOrigin}${cleanPath}#${cleanHash}`;
}
