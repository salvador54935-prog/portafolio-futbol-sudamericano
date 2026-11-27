export type TalentEra = '1960-1994' | '1995-2009' | '2010-2026';

export interface PlayerExportProfile {
  id: string;
  name: string;
  nationality: 'Argentina' | 'Brasil' | 'Uruguay' | 'Colombia' | 'Ecuador';
  era: TalentEra;
  departureYear: number;
  ageAtDeparture: number;
  academyClub: string;
  firstEuropeanClub: string;
  europeanCountry: string;
  subsequentCareer: string;
  transferContext: string;
  /** Initials & jersey number for archival editorial plate */
  archivalCode: string;
  playedLibertadoresSenior: boolean;
}

export interface ExportEraTrend {
  era: TalentEra;
  label: string;
  typicalAgeRange: string;
  avgSampleAge: number;
  structuralDriver: string;
}

export interface CountryExportStanding {
  country: string;
  ciesGlobalRankNote: string;
  expatriateScaleNote: string;
  primaryEuropeanGateways: string;
  sampleAvgDepartureAge: number;
}

export const TALENT_PROFILES: PlayerExportProfile[] = [
  {
    id: 'maradona',
    name: 'Diego Armando Maradona',
    nationality: 'Argentina',
    era: '1960-1994',
    departureYear: 1982,
    ageAtDeparture: 21,
    academyClub: 'Argentinos Juniors / Boca Juniors',
    firstEuropeanClub: 'FC Barcelona',
    europeanCountry: 'España',
    subsequentCareer: 'Napoli, Sevilla, Newell’s Old Boys y Boca Juniors. Campeón del mundo en 1986.',
    transferContext: 'Antes de partir a Europa disputó seis temporadas completas en Primera División argentina y fue campeón nacional con Boca Juniors en 1981.',
    archivalCode: 'ARG · 1982',
    playedLibertadoresSenior: false,
  },
  {
    id: 'zico',
    name: 'Zico (Arthur Antunes Coimbra)',
    nationality: 'Brasil',
    era: '1960-1994',
    departureYear: 1983,
    ageAtDeparture: 30,
    academyClub: 'Flamengo',
    firstEuropeanClub: 'Udinese',
    europeanCountry: 'Italia',
    subsequentCareer: 'Regresó a Flamengo en 1985 y cerró su carrera en Japón (Kashima Antlers).',
    transferContext: 'Caso paradigmático de la era pre-Bosman: permaneció en Brasil hasta los 30 años, ganando la Libertadores y la Intercontinental de 1981 con Flamengo antes de jugar en Italia.',
    archivalCode: 'BRA · 1983',
    playedLibertadoresSenior: true,
  },
  {
    id: 'ronaldo',
    name: 'Ronaldo Nazário',
    nationality: 'Brasil',
    era: '1960-1994',
    departureYear: 1994,
    ageAtDeparture: 17,
    academyClub: 'Cruzeiro',
    firstEuropeanClub: 'PSV Eindhoven',
    europeanCountry: 'Países Bajos',
    subsequentCareer: 'FC Barcelona, Inter de Milán, Real Madrid, AC Milan y Corinthians. Dos Balones de Oro.',
    transferContext: 'Anticipó el punto de inflexión de mediados de los noventa: dejó Cruzeiro con apenas 17 años rumbo a la Eredivisie tras integrar el plantel campeón mundial de 1994.',
    archivalCode: 'BRA · 1994',
    playedLibertadoresSenior: true,
  },
  {
    id: 'messi',
    name: 'Lionel Messi',
    nationality: 'Argentina',
    era: '1995-2009',
    departureYear: 2000,
    ageAtDeparture: 13,
    academyClub: 'Newell’s Old Boys (inferiores)',
    firstEuropeanClub: 'FC Barcelona (La Masia)',
    europeanCountry: 'España',
    subsequentCareer: 'Máximo goleador histórico del FC Barcelona, PSG, Inter Miami y campeón mundial con Argentina en 2022.',
    transferContext: 'Emigró a los 13 años sin debutar en el fútbol profesional argentino, en un contexto de crisis económica local y necesidad de tratamiento médico asumido por el club catalán.',
    archivalCode: 'ARG · 2000',
    playedLibertadoresSenior: false,
  },
  {
    id: 'kaka',
    name: 'Kaká (Ricardo Izecson)',
    nationality: 'Brasil',
    era: '1995-2009',
    departureYear: 2003,
    ageAtDeparture: 21,
    academyClub: 'São Paulo',
    firstEuropeanClub: 'AC Milan',
    europeanCountry: 'Italia',
    subsequentCareer: 'Ganador del Balón de Oro 2007 con AC Milan, Real Madrid y retorno breve a São Paulo.',
    transferContext: 'Completó más de cien partidos en el primer equipo de São Paulo y se coronó campeón del mundo en 2002 antes de dar el salto directo a la Serie A italiana.',
    archivalCode: 'BRA · 2003',
    playedLibertadoresSenior: true,
  },
  {
    id: 'forlan',
    name: 'Diego Forlán',
    nationality: 'Uruguay',
    era: '1995-2009',
    departureYear: 2002,
    ageAtDeparture: 22,
    academyClub: 'Peñarol / Danubio (inferiores) · Independiente',
    firstEuropeanClub: 'Manchester United',
    europeanCountry: 'Inglaterra',
    subsequentCareer: 'Villarreal, Atlético de Madrid (Bota de Oro europea), Inter de Milán y Peñarol.',
    transferContext: 'Formado en Uruguay y consolidado en Independiente de Avellaneda antes de pasar a la Premier League con 22 años.',
    archivalCode: 'URU · 2002',
    playedLibertadoresSenior: false,
  },
  {
    id: 'james',
    name: 'James Rodríguez',
    nationality: 'Colombia',
    era: '2010-2026',
    departureYear: 2010,
    ageAtDeparture: 18,
    academyClub: 'Envigado · Banfield (Argentina)',
    firstEuropeanClub: 'FC Porto',
    europeanCountry: 'Portugal',
    subsequentCareer: 'AS Mónaco, Real Madrid, Bayern Múnich, Everton, São Paulo y León.',
    transferContext: 'Tras debutar en Colombia y ser campeón en Argentina con Banfield a los 18 años, ingresó a Europa a través del Porto, puente habitual hacia las cinco grandes ligas.',
    archivalCode: 'COL · 2010',
    playedLibertadoresSenior: true,
  },
  {
    id: 'neymar',
    name: 'Neymar Jr.',
    nationality: 'Brasil',
    era: '2010-2026',
    departureYear: 2013,
    ageAtDeparture: 21,
    academyClub: 'Santos',
    firstEuropeanClub: 'FC Barcelona',
    europeanCountry: 'España',
    subsequentCareer: 'Paris Saint-Germain, Al-Hilal y regreso a Santos.',
    transferContext: 'Excepción notable de retención en la década de 2010: Santos logró sostenerlo hasta los 21 años gracias a contratos comerciales locales, ganando la Libertadores 2011.',
    archivalCode: 'BRA · 2013',
    playedLibertadoresSenior: true,
  },
  {
    id: 'valverde',
    name: 'Federico Valverde',
    nationality: 'Uruguay',
    era: '2010-2026',
    departureYear: 2016,
    ageAtDeparture: 18,
    academyClub: 'Peñarol',
    firstEuropeanClub: 'Real Madrid (Castilla)',
    europeanCountry: 'España',
    subsequentCareer: 'Deportivo La Coruña (cedido) y pilar del mediocampo del Real Madrid multicampeón de Champions.',
    transferContext: 'Acordado con Real Madrid siendo menor de edad y ejecutado al cumplir los 18 años tras disputar apenas una temporada en el primer equipo de Peñarol.',
    archivalCode: 'URU · 2016',
    playedLibertadoresSenior: true,
  },
  {
    id: 'vinicius',
    name: 'Vinícius Júnior',
    nationality: 'Brasil',
    era: '2010-2026',
    departureYear: 2018,
    ageAtDeparture: 18,
    academyClub: 'Flamengo',
    firstEuropeanClub: 'Real Madrid',
    europeanCountry: 'España',
    subsequentCareer: 'Figura ofensiva del Real Madrid, bicampeón de Champions League y premio The Best FIFA 2024.',
    transferContext: 'Consolidó el nuevo paradigma de captación directa: vendido apenas debutó en el primer equipo y trasladado a Madrid exactamente al cumplir la mayoría de edad reglamentaria FIFA (18 años).',
    archivalCode: 'BRA · 2018',
    playedLibertadoresSenior: true,
  },
  {
    id: 'alvarez',
    name: 'Julián Álvarez',
    nationality: 'Argentina',
    era: '2010-2026',
    departureYear: 2022,
    ageAtDeparture: 22,
    academyClub: 'River Plate',
    firstEuropeanClub: 'Manchester City',
    europeanCountry: 'Inglaterra',
    subsequentCareer: 'Campeón de Premier League y Champions con Manchester City; Atlético de Madrid y campeón mundial 2022.',
    transferContext: 'Uno de los pocos argentinos recientes en completar ciclo formativo en Libertadores (campeón 2018 y goleador local) antes de partir a los 22 años.',
    archivalCode: 'ARG · 2022',
    playedLibertadoresSenior: true,
  },
  {
    id: 'enzo',
    name: 'Enzo Fernández',
    nationality: 'Argentina',
    era: '2010-2026',
    departureYear: 2022,
    ageAtDeparture: 21,
    academyClub: 'River Plate (cesión en Defensa y Justicia)',
    firstEuropeanClub: 'SL Benfica',
    europeanCountry: 'Portugal',
    subsequentCareer: 'Campeón mundial en Catar 2022 y mediocampista del Chelsea.',
    transferContext: 'Tras destacarse apenas un año como titular en River Plate, pasó primero por Benfica (julio 2022) y seis meses después a la Premier League.',
    archivalCode: 'ARG · 2022',
    playedLibertadoresSenior: true,
  },
  {
    id: 'endrick',
    name: 'Endrick',
    nationality: 'Brasil',
    era: '2010-2026',
    departureYear: 2024,
    ageAtDeparture: 18,
    academyClub: 'Palmeiras',
    firstEuropeanClub: 'Real Madrid',
    europeanCountry: 'España',
    subsequentCareer: 'Integrante del plantel del Real Madrid e internacional absoluto con Brasil.',
    transferContext: 'Transferencia comprometida cuando tenía 16 años bajo la regla FIFA del artículo 19, incorporándose a Europa en julio de 2024 al cumplir los 18.',
    archivalCode: 'BRA · 2024',
    playedLibertadoresSenior: true,
  },
  {
    id: 'paez',
    name: 'Kendry Páez',
    nationality: 'Ecuador',
    era: '2010-2026',
    departureYear: 2025,
    ageAtDeparture: 18,
    academyClub: 'Independiente del Valle',
    firstEuropeanClub: 'Chelsea',
    europeanCountry: 'Inglaterra',
    subsequentCareer: 'Acuerdo cerrado a los 16 años con incorporación en Europa tras alcanzar la mayoría de edad en 2025.',
    transferContext: 'Ejemplo del alcance continental del scouting europeo: los clubes de la Premier League aseguran talentos en Ecuador antes de los 17 años.',
    archivalCode: 'ECU · 2025',
    playedLibertadoresSenior: true,
  },
  {
    id: 'estevao',
    name: 'Estêvão Willian',
    nationality: 'Brasil',
    era: '2010-2026',
    departureYear: 2025,
    ageAtDeparture: 18,
    academyClub: 'Cruzeiro (inferiores) · Palmeiras',
    firstEuropeanClub: 'Chelsea',
    europeanCountry: 'Inglaterra',
    subsequentCareer: 'Incorporado al Chelsea tras disputar el Mundial de Clubes 2025 con Palmeiras.',
    transferContext: 'Caso emblemático de la ventana actual: acordado a los 17 años y transferido definitivamente tras completar su participación en el Mundial Ampliado de 2025.',
    archivalCode: 'BRA · 2025',
    playedLibertadoresSenior: true,
  },
];

export const EXPORT_ERA_TRENDS: ExportEraTrend[] = [
  {
    era: '1960-1994',
    label: '1960–1994 · Retención madura',
    typicalAgeRange: '24–30 años (figuras locales)',
    avgSampleAge: 22.7,
    structuralDriver: 'Restricción de cupos extranjeros en ligas europeas (regla 2 o 3 extranjeros) permitía a Sudamérica retener a sus figuras en su plenitud.',
  },
  {
    era: '1995-2009',
    label: '1995–2009 · Apertura post-Bosman',
    typicalAgeRange: '19–22 años',
    avgSampleAge: 18.7,
    structuralDriver: 'Fallo Bosman (1995), pasaportes comunitarios y expansión de ingresos televisivos en Europa aceleraron la compra de futbolistas sub-23.',
  },
  {
    era: '2010-2026',
    label: '2010–2026 · Captación en edad juvenil',
    typicalAgeRange: '18 años (acuerdos a los 16–17)',
    avgSampleAge: 19.3,
    structuralDriver: 'Scouting globalizado y compra anticipada de derechos al límite mínimo permitido por el Reglamento FIFA (18 años para transferencias internacionales).',
  },
];

export const COUNTRY_EXPORT_STANDINGS: CountryExportStanding[] = [
  {
    country: 'Brasil',
    ciesGlobalRankNote: '1.º exportador mundial (CIES Football Observatory)',
    expatriateScaleNote: 'Más de 1.200–1.400 futbolistas expatriados activos en ligas profesionales rastreadas por CIES; promedio de edad en Serie A brasileña cercano a 27,5 años por salida temprana de juveniles.',
    primaryEuropeanGateways: 'Portugal, España, Inglaterra e Italia',
    sampleAvgDepartureAge: 20.5,
  },
  {
    country: 'Argentina',
    ciesGlobalRankNote: 'Top 3 mundial junto a Brasil y Francia (CIES)',
    expatriateScaleNote: 'Más de 900–1.000 futbolistas en ligas extranjeras según informes CIES; clubes como River Plate, Boca Juniors y Vélez lideran la formación continental.',
    primaryEuropeanGateways: 'España, Italia, Portugal e Inglaterra',
    sampleAvgDepartureAge: 19.3,
  },
  {
    country: 'Uruguay',
    ciesGlobalRankNote: 'Mayor densidad exportadora per cápita de Sudamérica',
    expatriateScaleNote: 'Mercado doméstico de escala reducida (~3,4 millones de hab.) dependiente de transferencias juveniles hacia Europa, Brasil, Argentina y México.',
    primaryEuropeanGateways: 'España, Italia e Inglaterra',
    sampleAvgDepartureAge: 20.0,
  },
  {
    country: 'Colombia y Ecuador',
    ciesGlobalRankNote: 'Crecimiento acelerado de exportación directa sub-20',
    expatriateScaleNote: 'Modelos de cantera como Atlético Nacional, Envigado e Independiente del Valle han pasado de vender a mercados regionales a colocar juveniles directo en Europa.',
    primaryEuropeanGateways: 'Portugal, Inglaterra, Bélgica y España',
    sampleAvgDepartureAge: 18.0,
  },
];
