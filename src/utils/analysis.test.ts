import test from 'node:test';
import assert from 'node:assert/strict';
import { HISTORICAL_MATCHES } from '../data/historicalMatches';
import { LIBERTADORES_EDITIONS } from '../data/libertadoresChampions';
import { TALENT_PROFILES } from '../data/talentExodus';
import {
  computeEraStats,
  filterMatches,
  filterLibertadores,
  getClubTitleLeaderboard,
  filterTalents,
  computeAverageDepartureAge,
  buildSectionShareUrl,
} from './analysis';

test('Copa Intercontinental (1960-2004) totals 43 finals with 22 CONMEBOL vs 21 UEFA titles', () => {
  const icMatches = filterMatches(HISTORICAL_MATCHES, {
    competition: 'intercontinental_1960_2004',
  });
  const stats = computeEraStats(icMatches);
  assert.equal(icMatches.length, 43);
  assert.equal(stats.saTitles, 22);
  assert.equal(stats.uefaTitles, 21);
});

test('Era 1960-1994 gives CONMEBOL 20 titles vs 13 UEFA titles', () => {
  const era1 = filterMatches(HISTORICAL_MATCHES, { era: '1960-1994' });
  const stats = computeEraStats(era1);
  assert.equal(stats.saTitles, 20);
  assert.equal(stats.uefaTitles, 13);
});

test('filterMatches narrows down by query and competition accurately', () => {
  const bocaMatches = filterMatches(HISTORICAL_MATCHES, { query: 'Boca' });
  assert.ok(bocaMatches.length >= 6);
  assert.ok(bocaMatches.every((m) => m.saClub === 'Boca Juniors'));

  const empty = filterMatches(HISTORICAL_MATCHES, { query: 'ClubInexistenteXYZ' });
  assert.equal(empty.length, 0);
});

test('Libertadores dataset spans 1960 to 2026 and ranks Independiente, Boca, Peñarol, and Flamengo accurately', () => {
  assert.equal(LIBERTADORES_EDITIONS[0].year, 1960);
  assert.equal(LIBERTADORES_EDITIONS[LIBERTADORES_EDITIONS.length - 1].year, 2026);
  assert.equal(LIBERTADORES_EDITIONS.length, 67);

  const leaderboard = getClubTitleLeaderboard(LIBERTADORES_EDITIONS);
  const byClub = new Map(leaderboard.map((c) => [c.club, c.titles]));

  assert.equal(byClub.get('Independiente'), 7);
  assert.equal(byClub.get('Boca Juniors'), 6);
  assert.equal(byClub.get('Peñarol'), 5);
  assert.equal(byClub.get('Flamengo'), 4);
  assert.equal(byClub.get('River Plate'), 4);
  assert.equal(byClub.get('Estudiantes LP'), 4);
});

test('filterLibertadores filters by country and decade properly', () => {
  const uru80s = filterLibertadores(LIBERTADORES_EDITIONS, {
    country: 'Uruguay',
    decade: '1980s',
  });
  assert.equal(uru80s.length, 4); // 1980 Nacional, 1982 Peñarol, 1987 Peñarol, 1988 Nacional
});

test('talent exodus filters and age computation work deterministically', () => {
  const brazilians = filterTalents(TALENT_PROFILES, { country: 'Brasil' });
  assert.ok(brazilians.length >= 5);
  const avgAge = computeAverageDepartureAge(brazilians);
  assert.ok(avgAge > 17 && avgAge < 25);

  assert.equal(computeAverageDepartureAge([]), 0);
});

test('buildSectionShareUrl normalizes slashes and hashes', () => {
  assert.equal(
    buildSectionShareUrl('https://example.org/', '/estudio', '#la-brecha'),
    'https://example.org/estudio#la-brecha'
  );
});
