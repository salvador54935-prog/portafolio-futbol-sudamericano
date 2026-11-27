export type ProtagonistClubId = 'boca' | 'flamengo' | 'independiente' | 'penarol';

export interface ClubTimelineItem {
  year: string;
  headline: string;
  detail: string;
}

export interface ClubDossier {
  id: ProtagonistClubId;
  name: string;
  country: string;
  city: string;
  founded: number;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  libertadoresTitles: number;
  intercontinentalTitles: number;
  cwcParticipationSummary: string;
  heroStatLabel: string;
  editorialSubtitle: string;
  historicalNarrative: string;
  europeanClashes: {
    year: number;
    tournament: string;
    opponent: string;
    score: string;
    outcome: 'Victoria' | 'Empate' | 'Derrota';
  }[];
  contemporaryContrast: string;
  timeline: ClubTimelineItem[];
}

export const CLUB_DOSSIERS: ClubDossier[] = [
  {
    id: 'boca',
    name: 'Boca Juniors',
    country: 'Argentina',
    city: 'Buenos Aires',
    founded: 1905,
    colors: { primary: '#0C2340', secondary: '#F2A900', accent: '#1D428A' },
    libertadoresTitles: 6,
    intercontinentalTitles: 3,
    cwcParticipationSummary: '1 final en Mundial de Clubes FIFA tradicional (2007) y fase de grupos en el Mundial Ampliado 2025.',
    heroStatLabel: '6 Copas Libertadores · 3 Copas Intercontinentales',
    editorialSubtitle: 'El último gigante rioplatense capaz de doblegar a la élite europea en la era post-Bosman',
    historicalNarrative:
      'Entre 1977 y 2003, Boca Juniors encarnó la resistencia competitiva del fútbol argentino frente a Europa. Tras su primera conquista intercontinental ante el Borussia Mönchengladbach (1977), el ciclo conducido por Carlos Bianchi entre 2000 y 2003 derrotó sucesivamente al Real Madrid de los "Galácticos" (2–1 en Tokio) y al AC Milan de Carlo Ancelotti por penales tras igualar 1–1 en Yokohama, en pleno auge económico de la UEFA.',
    europeanClashes: [
      { year: 1977, tournament: 'Copa Intercontinental', opponent: 'Borussia Mönchengladbach', score: '2–2 / 3–0', outcome: 'Victoria' },
      { year: 2000, tournament: 'Copa Intercontinental', opponent: 'Real Madrid', score: '2–1', outcome: 'Victoria' },
      { year: 2001, tournament: 'Copa Intercontinental', opponent: 'Bayern Múnich', score: '0–1 (t.s.)', outcome: 'Derrota' },
      { year: 2003, tournament: 'Copa Intercontinental', opponent: 'AC Milan', score: '1–1 (3–1 p.)', outcome: 'Empate' },
      { year: 2007, tournament: 'Mundial de Clubes FIFA', opponent: 'AC Milan', score: '2–4', outcome: 'Derrota' },
      { year: 2025, tournament: 'Mundial de Clubes Ampliado', opponent: 'Benfica / Bayern Múnich', score: '2–2 / 1–2', outcome: 'Derrota' },
    ],
    contemporaryContrast:
      'Aunque alcanzó las finales de Libertadores en 2012, 2018 y 2023 y mantiene una masa societaria masiva, la brecha cambiaria argentina y la salida prematura de juveniles formados en Boca Predio han limitado su poder de retención frente a clubes europeos y a la potencia brasileña. En el Mundial de Clubes 2025 mostró competitividad puntual ante Benfica (2–2) y Bayern (1–2), pero quedó eliminado en fase de grupos.',
    timeline: [
      { year: '1977–1978', headline: 'Primer bicampeonato de América y título en Alemania', detail: 'Con Juan Carlos Lorenzo en el banco, Boca conquista sus dos primeras Libertadores y golea 3–0 al Mönchengladbach en Karlsruhe.' },
      { year: '2000–2003', headline: 'La era Bianchi en Tokio y Yokohama', detail: 'Tres Libertadores en cuatro años y dos Intercontinentales ante Real Madrid y AC Milan, sustentadas en una columna vertebral madura y táctica.' },
      { year: '2007', headline: 'Última corona continental y caída ante Milan', detail: 'Con un Riquelme determinante gana su sexta Libertadores, pero en diciembre el AC Milan expone la diferencia de ritmo y recambio (4–2).' },
      { year: '2018–2025', headline: 'Finales sin título y asimetría financiera', detail: 'Pese a ser el plantel de mayor valor de mercado estimado en Argentina (~€102,7M en 2025/26), su presupuesto operativo dista de la élite brasileña y europea.' },
    ],
  },
  {
    id: 'flamengo',
    name: 'Flamengo',
    country: 'Brasil',
    city: 'Río de Janeiro',
    founded: 1895,
    colors: { primary: '#9B111E', secondary: '#141414', accent: '#C8102E' },
    libertadoresTitles: 4,
    intercontinentalTitles: 1,
    cwcParticipationSummary: 'Subcampeón Mundial 2019 (0–1 vs. Liverpool), 3.º en 2022, octavos en Mundial 2025 (3–1 vs. Chelsea; 2–4 vs. Bayern) y subcampeón Intercontinental FIFA 2025 (1–1 vs. PSG, pen.).',
    heroStatLabel: '4 Copas Libertadores (hasta 2025) · 1 Copa Intercontinental',
    editorialSubtitle: 'La excepción financiera sudamericana: saneamiento institucional y retorno a la élite global',
    historicalNarrative:
      'La generación dorada de 1981 liderada por Zico, Júnior y Leandro protagonizó una de las actuaciones sudamericanas más recordadas de la historia al golear 3–0 al Liverpool en Tokio. Tras décadas de inestabilidad administrativa, Flamengo inició en 2013 una profunda reestructuración financiera y de gobernanza que cristalizó en la era contemporánea: cuatro Libertadores acumuladas hasta 2025 (1981, 2019, 2022 y 2025).',
    europeanClashes: [
      { year: 1981, tournament: 'Copa Intercontinental', opponent: 'Liverpool', score: '3–0', outcome: 'Victoria' },
      { year: 2019, tournament: 'Mundial de Clubes FIFA', opponent: 'Liverpool', score: '0–1 (t.s.)', outcome: 'Derrota' },
      { year: 2025, tournament: 'Mundial de Clubes Ampliado', opponent: 'Chelsea', score: '3–1', outcome: 'Victoria' },
      { year: 2025, tournament: 'Mundial de Clubes Ampliado', opponent: 'Bayern Múnich', score: '2–4', outcome: 'Derrota' },
      { year: 2025, tournament: 'Copa Intercontinental FIFA', opponent: 'Paris Saint-Germain', score: '1–1 (1–2 p.)', outcome: 'Empate' },
    ],
    contemporaryContrast:
      'Flamengo constituye la principal prueba de que Sudamérica no es uniforme: según Deloitte Football Money League, ingresó en el Top 30 mundial (~€202,7M de ingresos operativos), apoyado en el mercado brasileño de televisión, socios y taquilla. Sin embargo, incluso el club más rico del continente sigue operando con cerca de una quinta parte de los ingresos de gigantes como el Real Madrid (€1.161M) y no logra retener a sus jóvenes prodigios ante ofertas europeas.',
    timeline: [
      { year: '1981', headline: 'La sinfonía de Tokio ante el Liverpool', detail: 'Tres goles en la primera mitad consagran a la generación de Zico como campeón del mundo.' },
      { year: '2013–2018', headline: 'Reestructuración de deuda y gobernanza', detail: 'Saneamiento de pasivos fiscales y aumento sostenido de ingresos comerciales y televisivos.' },
      { year: '2019–2022', headline: 'Bicampeonato moderno y paridad ante Liverpool', detail: 'En 2019 vence a River Plate en Lima y lleva al Liverpool de Klopp al alargue; en 2022 suma su tercera Libertadores.' },
      { year: '2025', headline: 'Cuarta Libertadores y duelo ante PSG y Chelsea', detail: 'Vence 1–0 a Palmeiras en Lima, derrota 3–1 al Chelsea en el Mundial de Clubes y lleva al PSG a penales en la Intercontinental FIFA.' },
    ],
  },
  {
    id: 'independiente',
    name: 'Independiente',
    country: 'Argentina',
    city: 'Avellaneda',
    founded: 1905,
    colors: { primary: '#A6192E', secondary: '#FFFFFF', accent: '#6B0F1A' },
    libertadoresTitles: 7,
    intercontinentalTitles: 2,
    cwcParticipationSummary: 'Sin participaciones en el formato Mundial de Clubes FIFA (su ciclo de títulos en Libertadores culminó en 1984).',
    heroStatLabel: '7 Copas Libertadores (récord histórico) · 2 Intercontinentales',
    editorialSubtitle: 'El Rey de Copas del siglo XX frente a la crisis institucional y deportiva del siglo XXI',
    historicalNarrative:
      'Ningún club ha igualado las siete Copas Libertadores de Independiente (1964, 1965, 1972, 1973, 1974, 1975 y 1984), incluida una racha irrepetible de cuatro títulos consecutivos. Su proyección mundial quedó grabada en dos conquistas intercontinentales emblemáticas: el triunfo 1–0 ante Juventus en Roma (1973) con gol de Ricardo Bochini y la victoria 1–0 frente al Liverpool en Tokio (1984).',
    europeanClashes: [
      { year: 1964, tournament: 'Copa Intercontinental', opponent: 'Inter de Milán', score: '1–0 / 0–2 / 0–1 (t.s.)', outcome: 'Derrota' },
      { year: 1965, tournament: 'Copa Intercontinental', opponent: 'Inter de Milán', score: '0–3 / 0–0', outcome: 'Derrota' },
      { year: 1972, tournament: 'Copa Intercontinental', opponent: 'Ajax', score: '1–1 / 0–3', outcome: 'Derrota' },
      { year: 1973, tournament: 'Copa Intercontinental', opponent: 'Juventus', score: '1–0', outcome: 'Victoria' },
      { year: 1974, tournament: 'Copa Intercontinental', opponent: 'Atlético de Madrid', score: '1–0 / 0–2', outcome: 'Derrota' },
      { year: 1984, tournament: 'Copa Intercontinental', opponent: 'Liverpool', score: '1–0', outcome: 'Victoria' },
    ],
    contemporaryContrast:
      'El contraste entre el pasado y el presente de Independiente ilustra las fracturas internas del fútbol sudamericano. A los factores macroeconómicos se sumaron décadas de déficit dirigencial, endeudamiento crónico, el descenso a la segunda división en 2013 y ausencias prolongadas en las instancias decisivas de la Libertadores (pese a sus Copas Sudamericanas de 2010 y 2017). Su gloria récord permanece intacta en los archivos, pero su estructura competitiva se vio profundamente erosionada.',
    timeline: [
      { year: '1964–1965', headline: 'Primer bicampeón argentino de América', detail: 'Inaugura la hegemonía argentina en la Libertadores y cae dignamente ante el "Grande Inter" de Helenio Herrera.' },
      { year: '1972–1975', headline: 'El tetracampeonato irrepetible', detail: 'Con figuras como Santoro, Pavoni, Bertoni y Bochini, domina América cuatro años seguidos y vence a la Juventus en Roma (1973).' },
      { year: '1984', headline: 'Séptima Libertadores y corona en Tokio', detail: 'Vence a Grêmio en la final continental y supera 1–0 al Liverpool campeón de Europa.' },
      { year: '2010–2026', headline: 'Desafíos financieros y reconstrucción', detail: 'Aunque conquistó dos Copas Sudamericanas (2010 y 2017), acumula más de cuatro décadas sin volver a una final de Copa Libertadores.' },
    ],
  },
  {
    id: 'penarol',
    name: 'Peñarol',
    country: 'Uruguay',
    city: 'Montevideo',
    founded: 1891,
    colors: { primary: '#181818', secondary: '#E5A91A', accent: '#C69214' },
    libertadoresTitles: 5,
    intercontinentalTitles: 3,
    cwcParticipationSummary: 'Subcampeón de la Libertadores 2011 y semifinalista en 2024; sin participaciones en el Mundial de Clubes FIFA.',
    heroStatLabel: '5 Copas Libertadores · Primer Tricampeón Intercontinental',
    editorialSubtitle: 'Pionero continental y potencia de un país de tres millones y medio de habitantes frente al mercado global',
    historicalNarrative:
      'Peñarol escribió los primeros capítulos de la rivalidad intercontinental. Campeón de las dos primeras Copas Libertadores (1960 y 1961), fue el primer club sudamericano en levantar la Copa Intercontinental al vencer al Benfica de Eusébio en 1961, repitió en 1966 con un doble 2–0 sobre el Real Madrid y alcanzó su tercera corona en 1982 frente al Aston Villa, además de cinco Libertadores hasta 1987.',
    europeanClashes: [
      { year: 1960, tournament: 'Copa Intercontinental', opponent: 'Real Madrid', score: '0–0 / 1–5', outcome: 'Derrota' },
      { year: 1961, tournament: 'Copa Intercontinental', opponent: 'Benfica', score: '0–1 / 5–0 / 2–1', outcome: 'Victoria' },
      { year: 1966, tournament: 'Copa Intercontinental', opponent: 'Real Madrid', score: '2–0 / 2–0', outcome: 'Victoria' },
      { year: 1982, tournament: 'Copa Intercontinental', opponent: 'Aston Villa', score: '2–0', outcome: 'Victoria' },
      { year: 1987, tournament: 'Copa Intercontinental', opponent: 'FC Porto', score: '1–2 (t.s.)', outcome: 'Derrota' },
    ],
    contemporaryContrast:
      'El caso de Peñarol refleja el impacto directo de la escala demográfica y televisiva en el fútbol moderno. En una liga uruguaya de mercado interno pequeño, el club depende estructuralmente de la formación y transferencia temprana de futbolistas (como Federico Valverde) para sostener su presupuesto. Aunque alcanzó la final de la Libertadores 2011 y las semifinales en 2024, sostener planteles frente a Brasil y Europa representa un reto estructural permanente.',
    timeline: [
      { year: '1960–1961', headline: 'Pionero de América y primer campeón intercontinental', detail: 'Con Alberto Spencer como referente, inaugura el palmarés de la Libertadores y derrota al Benfica en el desempate en Montevideo.' },
      { year: '1966', headline: 'La revancha perfecta en el Bernabéu', detail: 'Supera 2–0 a Real Madrid en el Centenario y vuelve a vencer 2–0 en Madrid.' },
      { year: '1982–1987', headline: 'Tricampeón mundial y quinta Libertadores', detail: 'Vence al Aston Villa en Tokio (1982) y con goles agónicos logra su quinta Libertadores en 1987.' },
      { year: '2011–2024', headline: 'Competitividad episódica en la era moderna', detail: 'Subcampeón continental en 2011 y semifinalista en 2024, compitiendo desde una economía exportadora.' },
    ],
  },
];
