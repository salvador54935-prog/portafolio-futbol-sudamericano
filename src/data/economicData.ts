export interface RevenueComparisonItem {
  club: string;
  region: 'UEFA' | 'CONMEBOL';
  country: string;
  /** Official Deloitte Football Money League operating revenue (excl. player sales), in EUR millions */
  operatingRevenueEurM: number | null;
  revenuePeriod: string;
  revenueSource: string;
  /** Estimated Transfermarkt squad market value (NOT club budget), in EUR millions */
  estimatedSquadValueEurM: number;
  squadValuePeriod: string;
  note: string;
}

export interface StructuralGapDimension {
  id: string;
  title: string;
  europeanModel: string;
  southAmericanModel: string;
  evidenceNote: string;
}

export const ECONOMIC_BENCHMARKS: RevenueComparisonItem[] = [
  {
    club: 'Real Madrid',
    region: 'UEFA',
    country: 'España',
    operatingRevenueEurM: 1161,
    revenuePeriod: 'Temp. 2024/25 (Deloitte 2026)',
    revenueSource: 'Deloitte Football Money League 2026',
    estimatedSquadValueEurM: 1300,
    squadValuePeriod: 'Estimación de mercado 2025/26',
    note: 'Primer club en superar los €1.000M y €1.161M de ingresos operativos anuales (sin contar ventas de jugadores).',
  },
  {
    club: 'Manchester City',
    region: 'UEFA',
    country: 'Inglaterra',
    operatingRevenueEurM: 838,
    revenuePeriod: 'Temp. 2023/24 (Deloitte 2025)',
    revenueSource: 'Deloitte Football Money League',
    estimatedSquadValueEurM: 1250,
    squadValuePeriod: 'Estimación de mercado 2025/26',
    note: 'Respaldo de derechos televisivos globales de la Premier League y contratos comerciales internacionales.',
  },
  {
    club: 'Flamengo',
    region: 'CONMEBOL',
    country: 'Brasil',
    operatingRevenueEurM: 202.7,
    revenuePeriod: 'Corte Deloitte 2025/26 (Puesto #29)',
    revenueSource: 'Deloitte Football Money League / Balance institucional',
    estimatedSquadValueEurM: 201,
    squadValuePeriod: 'Estimación de mercado 2025/26',
    note: 'Único club sudamericano dentro del Top 30 mundial de Deloitte; aun así representa ~17,5% del ingreso operativo del Real Madrid.',
  },
  {
    club: 'Palmeiras',
    region: 'CONMEBOL',
    country: 'Brasil',
    operatingRevenueEurM: null,
    revenuePeriod: 'Fuera del Top 30 Deloitte',
    revenueSource: 'Dato no incluido en el ranking público Top 30 de Deloitte',
    estimatedSquadValueEurM: 210,
    squadValuePeriod: 'Estimación de mercado 2025/26',
    note: 'Líder sudamericano en valoración estimada de plantilla gracias a sus academias y estabilidad administrativa, aunque sin publicar cifra comparable en el Top 30 Deloitte.',
  },
  {
    club: 'Boca Juniors',
    region: 'CONMEBOL',
    country: 'Argentina',
    operatingRevenueEurM: null,
    revenuePeriod: 'Fuera del Top 30 Deloitte',
    revenueSource: 'Sin desglose homogéneo en EUR en Deloitte Top 30',
    estimatedSquadValueEurM: 102.7,
    squadValuePeriod: 'Estimación de mercado 2025/26',
    note: 'Mayor valoración estimada de plantel en Argentina, pero condicionado por el tipo de cambio, la moneda local y el menor valor en divisas de los derechos de TV argentinos.',
  },
];

export const STRUCTURAL_DIMENSIONS: StructuralGapDimension[] = [
  {
    id: 'tv',
    title: 'Derechos audiovisuales y moneda de ingreso',
    europeanModel: 'Contratos globales en euros o libras esterlinas (Premier League, LaLiga, UEFA Champions League) vendidos a audiencias de Asia, América y Oriente Medio.',
    southAmericanModel: 'Ingresos televisivos ligados mayormente a mercados internos en moneda local (peso argentino, real brasileño, peso uruguayo), vulnerables a devaluaciones cambiarias.',
    evidenceNote: 'La asimetría cambiaria entre el euro y las monedas sudamericanas encarece la retención salarial incluso cuando los estadios están llenos.',
  },
  {
    id: 'commercial',
    title: 'Patrocinios globales y explotación de marca',
    europeanModel: 'Patrocinadores multinacionales (aerolíneas, tecnología, fondos globales) y estadios multifuncionales explotados los 365 días.',
    southAmericanModel: 'Patrocinios predominantemente regionales o de casas de apuestas locales; Brasil ha cerrado parcialmente la brecha con el mercado de consumo de 200M+ habitantes.',
    evidenceNote: 'Según Deloitte, el área comercial supera ya el 40% de los ingresos de la élite europea.',
  },
  {
    id: 'transfers',
    title: 'Dependencia estructural de la venta de jugadores',
    europeanModel: 'Los clubes de élite financian sus salarios con ingresos recurrentes (TV, estadio, comercial) y compran talento ya formado o de élite.',
    southAmericanModel: 'Incluso clubes grandes de Argentina, Uruguay y Colombia necesitan vender juveniles cada año para equilibrar sus balances operativos.',
    evidenceNote: 'Deloitte excluye las transferencias de su ranking operativo; en Sudamérica, esas ventas son parte vital del presupuesto anual.',
  },
  {
    id: 'infrastructure',
    title: 'Infraestructura, centros de alto rendimiento y calendario',
    europeanModel: 'Centros de ciencia deportiva de primer nivel, céspedes híbridos uniformes y calendarios coordinados con pausas competitivas claras.',
    southAmericanModel: 'Mientras clubes líderes de Brasil (Flamengo, Palmeiras, Atlético Mineiro) o casos como Independiente del Valle modernizaron sus predios, persisten brechas logísticas, viajes continentales extensos y calendarios de hasta 70 partidos anuales.',
    evidenceNote: 'En el Mundial de Clubes e Intercontinental, el campeón sudamericano suele llegar al final de su temporada anual.',
  },
];
