export interface ResearchSource {
  id: string;
  institution: string;
  title: string;
  period: string;
  category: 'Oficial' | 'Observatorio' | 'Económica' | 'Archivo Histórico';
  scope: string;
  url: string;
}

export interface AssetAttribution {
  id: string;
  assetPath: string;
  section: string;
  description: string;
  origin: string;
  licenseNote: string;
}

export const RESEARCH_SOURCES: ResearchSource[] = [
  {
    id: 'fifa-cwc',
    institution: 'FIFA (Fédération Internationale de Football Association)',
    title: 'Archivo Oficial del Mundial de Clubes FIFA, Copa Intercontinental FIFA (2024+) y Mundial Ampliado 2025',
    period: '2000–2025',
    category: 'Oficial',
    scope: 'Reglamentos, sedes, llaves, marcadores oficiales y Reglamento sobre el Estatuto y la Transferencia de Jugadores (Art. 19).',
    url: 'https://www.fifa.com',
  },
  {
    id: 'conmebol-lib',
    institution: 'CONMEBOL',
    title: 'Anuarios y registros históricos de la CONMEBOL Libertadores',
    period: '1960–2026',
    category: 'Oficial',
    scope: 'Palmarés oficial, campeones, subcampeones y calendario competitivo de la edición 2026.',
    url: 'https://www.conmebol.com',
  },
  {
    id: 'uefa-ucl',
    institution: 'UEFA',
    title: 'Historial de Campeones de la Copa de Europa / UEFA Champions League y registros intercontinentales',
    period: '1955–2025',
    category: 'Oficial',
    scope: 'Participantes europeos en Copa Intercontinental y Mundial de Clubes, y distribución financiera de competiciones UEFA.',
    url: 'https://www.uefa.com',
  },
  {
    id: 'cies-obs',
    institution: 'CIES Football Observatory',
    title: 'Weekly Post & Demographic Studies: Global Expatriate Footballers & Club-Trained Players',
    period: '2015–2025',
    category: 'Observatorio',
    scope: 'Rankings globales de países exportadores (Brasil #1, Argentina Top 3), edad media de plantillas domésticas y redes de migración.',
    url: 'https://football-observatory.com',
  },
  {
    id: 'deloitte-fml',
    institution: 'Deloitte Sports Business Group',
    title: 'Deloitte Football Money League (ediciones 2025 y 2026)',
    period: 'Temporadas 2023/24 y 2024/25',
    category: 'Económica',
    scope: 'Ingresos operativos reales (taquilla, TV y comercial, excluyendo ventas de pases): Real Madrid (€1.161M) y ingreso de Flamengo (#29, ~€202,7M).',
    url: 'https://www.deloitte.com',
  },
  {
    id: 'rsssf-archive',
    institution: 'RSSSF (Rec.Sport.Soccer Statistics Foundation)',
    title: 'Intercontinental Club Cup & Copa Libertadores Historical Archives',
    period: '1960–2025',
    category: 'Archivo Histórico',
    scope: 'Marcadores desagregados de series ida y vuelta, partidos de desempate en los años 60 y 70, y renuncias de clubes europeos.',
    url: 'https://www.rsssf.org',
  },
  {
    id: 'transfermarkt-val',
    institution: 'Transfermarkt / Evaluaciones de Mercado',
    title: 'Estimaciones de valor agregado de mercado de plantillas',
    period: '2025–2026',
    category: 'Económica',
    scope: 'Valores estimados de mercado (no ingresos ni presupuestos oficiales) para dimensionar la asimetría relativa entre planteles.',
    url: 'https://www.transfermarkt.com',
  },
];

export const ASSET_ATTRIBUTIONS: AssetAttribution[] = [
  {
    id: 'img-hero',
    assetPath: '/src/assets/images/hero_intercontinental_stadium_1795752776543.jpg',
    section: 'Portada Editorial',
    description: 'Fotografía editorial generada de estadio sudamericano iluminado al anochecer.',
    origin: 'Generación visual propia del proyecto (sin uso de fotografías protegidas de agencias externas).',
    licenseNote: 'Uso libre editorial dentro del proyecto.',
  },
  {
    id: 'img-archival',
    assetPath: '/src/assets/images/archival_match_vintage_1795752777629.jpg',
    section: 'El Dominio Histórico (1960–1994)',
    description: 'Ilustración fotográfica documental en monocromo de duelo clásico en césped.',
    origin: 'Generación visual propia del proyecto inspirada en la estética de archivo de los años 60–70.',
    licenseNote: 'Uso libre editorial dentro del proyecto.',
  },
  {
    id: 'img-trophy',
    assetPath: '/src/assets/images/editorial_trophy_archive_1795752777741.jpg',
    section: 'Copa Intercontinental y Archivo de Campeones',
    description: 'Naturaleza muerta editorial de trofeo plateado, balón de cuero y programas de época.',
    origin: 'Generación visual propia del proyecto.',
    licenseNote: 'Uso libre editorial dentro del proyecto.',
  },
  {
    id: 'img-academy',
    assetPath: '/src/assets/images/academy_talent_dawn_1795752778732.jpg',
    section: 'La Fuga de Talentos',
    description: 'Escena documental matutina de jóvenes futbolistas entrenando en cancha urbana.',
    origin: 'Generación visual propia del proyecto.',
    licenseNote: 'Uso libre editorial dentro del proyecto.',
  },
  {
    id: 'img-europe',
    assetPath: '/src/assets/images/european_superclub_arena_1795752778638.jpg',
    section: 'La Desigualdad Económica',
    description: 'Vista arquitectónica de megaestadio contemporáneo europeo.',
    origin: 'Generación visual propia del proyecto.',
    licenseNote: 'Uso libre editorial dentro del proyecto.',
  },
  {
    id: 'svg-emblems',
    assetPath: 'Componentes SVG geométricos propios',
    section: 'Los Grandes Protagonistas y Libertadores',
    description: 'Emblemas geométricos esquemáticos inspirados en los colores históricos de cada club.',
    origin: 'Ilustración vectorial minimalista de identificación informativa; no reproduce logotipos oficiales registrados.',
    licenseNote: 'Los nombres, marcas y denominaciones históricas pertenecen a sus respectivos clubes.',
  },
];
