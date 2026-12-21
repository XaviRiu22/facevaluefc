import type { IdCheckLevel, Locale, OddsLevel } from "@/lib/types";
import type { AccessStatus } from "@/lib/verdict";

export const copy = {
  en: {
    brand: "FaceValueFC",
    domain: "facevaluefc.com",
    tagline: "Official face-value football tickets and matchday travel across Europe.",
    navFixtures: "Fixtures",
    navClubs: "Clubs & Stadiums",
    navTrip: "Trip Finder",
    navScam: "Scam Check",
    langToggle: "Language",
    skip: "Skip to content",
    heroKicker: "Season 2026/27 · 135 verified home fixtures",
    heroTitle: "Find the match. Check the legal ticket route.",
    heroLead:
      "Search a club, opponent, city, or stadium, then set your travel dates. Every verdict uses the real fixture and the verified club rules.",
    searchLabel: "Search",
    searchPlaceholder: "Club, opponent, city, stadium",
    cityLabel: "City",
    fromLabel: "From",
    toLabel: "To",
    competitionLabel: "Competition",
    accessLabel: "Ticket access",
    filterAll: "All",
    accessFace: "Tourists can buy face value",
    accessMember: "Member window",
    accessHospitality: "Hospitality only",
    ctaCheck: "Check",
    opensNewTab: "opens in a new tab",
    redirectLead: "This guide has moved to",
    findMatches: "Find matches",
    heroTripCta: "Matchday Trip Finder",
    heroScamCta: "Ticket Scam Checker",
    pathsKicker: "Start here",
    pathTripTitle: "Matchday Trip Finder",
    pathTripLead: "Pick a city and travel dates. See the real home fixtures on while you are there, with the legal ticket route.",
    pathTripCta: "Open Trip Finder",
    pathScamTitle: "Ticket Scam Checker",
    pathScamLead: "Sale windows, sitting together, foreign cards, ID checks, and unauthorized resale — the checks fans actually need.",
    pathScamCta: "Run a scam check",
    pathClubsTitle: "Club ticket guides",
    pathClubsLead: "Official portals, membership rules, and face-value ranges for Europe’s top 25 clubs.",
    pathClubsCta: "Browse club guides",
    nextGuidesTitle: "Next home nights",
    nextGuidesLead: "Clubs with the soonest verified home fixtures. Open the official ticket guide before you travel.",
    nextHomeLabel: "Next home",
    clubGuideLink: "Official ticket guide",
    fixturesLead: "Every verified home fixture in the current window, grouped by date, with a direct link to the club’s official ticket guide.",
    upcoming: "Upcoming fixtures",
    matchSpotlight: "Match spotlight",
    noFixtures: "No fixtures match those filters.",
    results: "matches",
    showAllFixtures: "Show all fixtures",
    showFewerFixtures: "Show fewer fixtures",
    quickAnswer: "Quick Answer",
    faceValueLikely: "Face Value Likely",
    memberWindow: "Member Window",
    hospitalityOnly: "Hospitality only",
    oddsEasy: "Easy",
    oddsHigh: "High",
    oddsModerate: "Moderate",
    oddsHard: "Hard",
    oddsVeryHard: "Very Hard",
    faceValueOdds: "Face-value odds",
    saleOdds: "General-sale odds",
    saleWindow: "Release window",
    ticketsDrop: "When tickets drop",
    membership: "Membership",
    membershipRequired: "Required",
    membershipOptional: "Not mandatory",
    membershipNone: "No paid membership listed",
    membershipAsk: "Membership required?",
    membershipChipNo: "No",
    membershipChipOptional: "Optional",
    membershipChipYes: "Yes (ballot)",
    officialPrice: "Official price",
    idCheck: "ID / passport check",
    idStandard: "Standard",
    idModerate: "Moderate",
    idStrict: "Strict",
    priceRange: "Face-value range",
    sittingTogether: "Sitting together & neutral sections",
    warnings: "Card, ID, and scam warnings",
    matchdayTips: "Stadium tips, ID check & seating",
    whereToBuy: "Where to buy",
    matchdayOptions: "Matchday options",
    officialPortal: "Buy on Official Club Portal",
    p1Travel: "Official hospitality (P1 Travel)",
    p1TravelHint: "Guaranteed seats",
    stadiumTour: "Stadium tour (GetYourGuide)",
    stadiumTourHint: "Museum and pitch access",
    hotels: "Hotels near the stadium (Booking.com)",
    hotelsHint: "Matchday stays nearby",
    affiliateNote: "Partner links may earn FaceValueFC a commission. They never replace the official club portal.",
    viewGuide: "Full club guide",
    directoryTitle: "Clubs & stadiums",
    directoryLead: "Real stadium photos, crests, and tourist ticket difficulty for all 25 clubs.",
    searchClubs: "Search clubs",
    searchClubsPlaceholder: "Club, city, or stadium",
    filterLeague: "League",
    filterDifficulty: "Tourist difficulty",
    filterId: "ID check",
    difficultyHint: "Difficulty uses each club’s normal league-match odds.",
    clubsCount: "clubs",
    noClubs: "No clubs match those filters.",
    colClub: "Club",
    colLeague: "League",
    colCity: "City",
    colStadium: "Stadium",
    colCapacity: "Capacity",
    colOdds: "Tourist odds",
    colId: "ID check",
    colMember: "Membership",
    colPrice: "Normal match €",
    alertsTitle: "General-sale alerts",
    alertsHomeLead: "Alert me when a club opens general sale + weekly European matchday digest.",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    clubAlertLabel: "Club alert",
    anyClub: "Weekly digest only",
    signup: "Get alerts",
    signupSending: "Saving…",
    signupOk: "You’re on the list. We’ll use this address only for FaceValueFC sale alerts and the weekly digest.",
    signupMail: "Email hello@facevaluefc.com if you want a direct confirmation.",
    signupBad: "Enter a valid email address.",
    signupErr: "Could not save that signup. Try again in a moment.",
    privacyNote: "We store the email, chosen club, and language on this device. We do not sell the list.",
    quickFacts: "Quick facts",
    stadium: "Stadium",
    capacity: "Capacity",
    lastVerified: "Last verified",
    season: "Season",
    matchOdds: "Tourist odds by match type",
    bestSections: "Best neutral sections",
    scamTitle: "Scam & gotcha warnings",
    transit: "Transit to stadium",
    preMatch: "Pre-match neighborhood",
    tourHotels: "Stadium tour & hotels",
    tourAvailable: "Stadium tour",
    tourUnavailable: "No current stadium tour",
    homeFixtures: "Upcoming home fixtures",
    selectFixture: "Select a fixture for the match-specific verdict.",
    faqTitle: "Questions fans ask",
    footerBlurb:
      "FaceValueFC is an independent guide. We link only to official club ticket portals and authorized partners — never unauthorized touts or unofficial resale.",
    footerAffiliate:
      "Some hotel, stadium-tour, and package links are affiliate links. FaceValueFC may earn a commission if you book, at no extra cost to you.",
    footerData:
      "Club rules come from the verified 20 December 2026 dataset. Fixtures, crests, and stadium photos cover 21 December 2026 to 28 February 2027.",
    footerLegal: "Always confirm prices, sale times, and ID rules on the club’s official portal before you travel.",
    notFoundTitle: "Page not found",
    notFoundLead: "That club or page is not in the verified FaceValueFC dataset.",
    tripTitle: "Trip Finder",
    tripLead: "Tell us the city and travel dates. We’ll show the real matches on while you’re there.",
    scamTitlePage: "Scam Check",
    scamLead:
      "The questions fans actually ask before they travel: sale windows, sitting together, foreign cards, ID checks, and unauthorized resale.",
    observedIn: "Seen in",
    officialVsPartner: "Official box office vs authorized partner",
    officialBox: "Official club portal",
    officialBoxBody: "Face-value tickets, club membership rules, and the only primary sale. Keep a backup card ready for 3-D Secure.",
    partnerBox: "Authorized partner",
    partnerBoxBody: "P1 Travel packages are the legal fallback when general sale is closed or hospitality is the realistic route.",
    toutBox: "Unauthorized resale",
    toutBoxBody: "StubHub, Viagogo, street touts, and shared logins can leave you with a cancelled barcode. FaceValueFC does not link to them.",
    crestBar: "Top 25 clubs",
    vs: "vs",
    utc: "UTC",
    photoCredit: "Stadium photo",
    intentsTitle: "What travelling fans actually search",
    intentsLead: "Sale windows, sitting together, foreign cards, ID checks, and avoiding unauthorized resale.",
    menu: "Menu",
  },
  es: {
    brand: "FaceValueFC",
    domain: "facevaluefc.com",
    tagline: "Entradas oficiales a precio de taquilla y viaje de partido en Europa.",
    navFixtures: "Partidos",
    navClubs: "Clubes y estadios",
    navTrip: "Buscador de viaje",
    navScam: "Antiestafas",
    langToggle: "Idioma",
    skip: "Saltar al contenido",
    heroKicker: "Temporada 2026/27 · 135 partidos locales verificados",
    heroTitle: "Encuentra el partido. Comprueba la vía legal.",
    heroLead:
      "Busca club, rival, ciudad o estadio y marca tus fechas de viaje. Cada veredicto usa el partido real y las normas verificadas del club.",
    searchLabel: "Buscar",
    searchPlaceholder: "Club, rival, ciudad, estadio",
    cityLabel: "Ciudad",
    fromLabel: "Desde",
    toLabel: "Hasta",
    competitionLabel: "Competición",
    accessLabel: "Acceso a entradas",
    filterAll: "Todos",
    accessFace: "El turista puede comprar a precio oficial",
    accessMember: "Ventana de socio",
    accessHospitality: "Solo hospitalidad",
    ctaCheck: "Ver",
    opensNewTab: "se abre en una pestaña nueva",
    redirectLead: "Esta guía se ha movido a",
    findMatches: "Buscar partidos",
    heroTripCta: "Buscador de viaje",
    heroScamCta: "Antiestafas de entradas",
    pathsKicker: "Empieza aquí",
    pathTripTitle: "Buscador de viaje",
    pathTripLead: "Elige ciudad y fechas. Te mostramos los partidos locales reales mientras estás allí, con la vía legal de compra.",
    pathTripCta: "Abrir el buscador",
    pathScamTitle: "Antiestafas de entradas",
    pathScamLead: "Plazos de venta, sentarse juntos, tarjetas extranjeras, control de DNI y reventa no autorizada.",
    pathScamCta: "Revisar una entrada",
    pathClubsTitle: "Guías de clubes",
    pathClubsLead: "Portales oficiales, normas de membresía y rangos a precio de taquilla de los 25 clubes.",
    pathClubsCta: "Ver guías de clubes",
    nextGuidesTitle: "Próximas noches en casa",
    nextGuidesLead: "Clubes con el siguiente partido local verificado. Abre la guía oficial antes de viajar.",
    nextHomeLabel: "Próximo en casa",
    clubGuideLink: "Guía oficial de entradas",
    fixturesLead: "Todos los partidos locales verificados de esta ventana, agrupados por fecha, con enlace directo a la guía oficial de cada club.",
    upcoming: "Próximos partidos",
    matchSpotlight: "Partido destacado",
    noFixtures: "Ningún partido coincide con esos filtros.",
    results: "partidos",
    showAllFixtures: "Mostrar todos los partidos",
    showFewerFixtures: "Mostrar menos partidos",
    quickAnswer: "Respuesta rápida",
    faceValueLikely: "Precio oficial probable",
    memberWindow: "Ventana de socio",
    hospitalityOnly: "Solo hospitalidad",
    oddsEasy: "Fácil",
    oddsHigh: "Alta",
    oddsModerate: "Moderada",
    oddsHard: "Difícil",
    oddsVeryHard: "Muy difícil",
    faceValueOdds: "Opciones a precio oficial",
    saleOdds: "Opciones venta general",
    saleWindow: "Plazo de venta",
    ticketsDrop: "Cuándo salen",
    membership: "Membresía",
    membershipRequired: "Obligatoria",
    membershipOptional: "No obligatoria",
    membershipNone: "Sin membresía de pago indicada",
    membershipAsk: "¿Membresía obligatoria?",
    membershipChipNo: "No obligatoria",
    membershipChipOptional: "Opcional",
    membershipChipYes: "Sí (sorteo)",
    officialPrice: "Precio oficial",
    idCheck: "Control de DNI / pasaporte",
    idStandard: "Estándar",
    idModerate: "Moderado",
    idStrict: "Estricto",
    priceRange: "Rango a precio oficial",
    sittingTogether: "Sentarse juntos y zonas neutrales",
    warnings: "Avisos de tarjeta, DNI y estafas",
    matchdayTips: "Ver consejos de estadio, DNI y gradas",
    whereToBuy: "Dónde comprar",
    matchdayOptions: "Opciones del día de partido",
    officialPortal: "Comprar en taquilla oficial",
    p1Travel: "Hospitalidad oficial (P1 Travel)",
    p1TravelHint: "Asientos garantizados",
    stadiumTour: "Tour del estadio (GetYourGuide)",
    stadiumTourHint: "Museo y acceso al césped",
    hotels: "Hoteles cerca del estadio (Booking.com)",
    hotelsHint: "Estancias junto al estadio",
    affiliateNote: "Los enlaces de colaboradores pueden generar comisión para FaceValueFC. Nunca sustituyen el portal oficial del club.",
    viewGuide: "Guía completa",
    directoryTitle: "Clubes y estadios",
    directoryLead: "Fotos reales de estadios, escudos y dificultad para turistas en los 25 clubes.",
    searchClubs: "Buscar clubes",
    searchClubsPlaceholder: "Club, ciudad o estadio",
    filterLeague: "Liga",
    filterDifficulty: "Dificultad turista",
    filterId: "Control de DNI",
    difficultyHint: "La dificultad usa las opciones de un partido de liga normal.",
    clubsCount: "clubes",
    noClubs: "Ningún club coincide con esos filtros.",
    colClub: "Club",
    colLeague: "Liga",
    colCity: "Ciudad",
    colStadium: "Estadio",
    colCapacity: "Aforo",
    colOdds: "Opciones turista",
    colId: "Control DNI",
    colMember: "Membresía",
    colPrice: "Partido normal €",
    alertsTitle: "Alertas de venta general",
    alertsHomeLead: "Avísame cuando un club abra la venta general + resumen semanal de jornadas europeas.",
    emailLabel: "Correo",
    emailPlaceholder: "tu@correo.com",
    clubAlertLabel: "Alerta de club",
    anyClub: "Solo el resumen semanal",
    signup: "Quiero alertas",
    signupSending: "Guardando…",
    signupOk: "Estás en la lista. Usaremos este correo solo para alertas de venta de FaceValueFC y el resumen semanal.",
    signupMail: "Escribe a hello@facevaluefc.com si quieres una confirmación directa.",
    signupBad: "Introduce un correo válido.",
    signupErr: "No se pudo guardar el alta. Inténtalo de nuevo en un momento.",
    privacyNote: "Guardamos el correo, el club elegido y el idioma en este dispositivo. No vendemos la lista.",
    quickFacts: "Datos rápidos",
    stadium: "Estadio",
    capacity: "Aforo",
    lastVerified: "Última verificación",
    season: "Temporada",
    matchOdds: "Opciones para turistas según el partido",
    bestSections: "Mejores zonas neutrales",
    scamTitle: "Estafas y trampas",
    transit: "Cómo llegar al estadio",
    preMatch: "Barrio de previa",
    tourHotels: "Tour del estadio y hoteles",
    tourAvailable: "Tour del estadio",
    tourUnavailable: "Sin tour de estadio ahora",
    homeFixtures: "Próximos partidos en casa",
    selectFixture: "Elige un partido para ver el veredicto concreto.",
    faqTitle: "Preguntas habituales",
    footerBlurb:
      "FaceValueFC es una guía independiente. Enlazamos solo a portales oficiales de los clubes y colaboradores autorizados — nunca a reventa no autorizada.",
    footerAffiliate:
      "Algunos enlaces de hoteles, tours y paquetes son de afiliación. FaceValueFC puede cobrar comisión si reservas, sin coste extra para ti.",
    footerData:
      "Las normas de club salen del dataset verificado el 20 de diciembre de 2026. Partidos, escudos y fotos cubren del 21 de diciembre de 2026 al 28 de febrero de 2027.",
    footerLegal: "Confirma siempre precios, plazos y normas de identidad en el portal oficial del club antes de viajar.",
    notFoundTitle: "Página no encontrada",
    notFoundLead: "Ese club o página no está en el dataset verificado de FaceValueFC.",
    tripTitle: "Buscador de viaje",
    tripLead: "Dinos la ciudad y las fechas. Te mostramos los partidos reales mientras estás allí.",
    scamTitlePage: "Antiestafas",
    scamLead:
      "Lo que de verdad preguntan los aficionados antes de viajar: plazos de venta, sentarse juntos, tarjetas extranjeras, control de DNI y reventa no autorizada.",
    observedIn: "Visto en",
    officialVsPartner: "Taquilla oficial frente a colaborador autorizado",
    officialBox: "Portal oficial del club",
    officialBoxBody: "Entradas a precio oficial, normas de membresía y la única venta primaria. Ten una tarjeta de respaldo para el 3-D Secure.",
    partnerBox: "Colaborador autorizado",
    partnerBoxBody: "Los paquetes de P1 Travel son la alternativa legal cuando la venta general está cerrada o la hospitalidad es la vía realista.",
    toutBox: "Reventa no autorizada",
    toutBoxBody: "StubHub, Viagogo, reventa callejera y cuentas compartidas pueden dejarte con un código anulado. FaceValueFC no enlaza a ellos.",
    crestBar: "Top 25 clubes",
    vs: "vs",
    utc: "UTC",
    photoCredit: "Foto del estadio",
    intentsTitle: "Lo que de verdad buscan los aficionados de viaje",
    intentsLead: "Plazos de venta, sentarse juntos, tarjetas extranjeras, control de DNI y evitar la reventa no autorizada.",
    menu: "Menú",
  },
} as const;

export type Copy = (typeof copy)[Locale];

export function t(locale: Locale): Copy {
  return copy[locale];
}

export function oddsLabel(locale: Locale, level: OddsLevel): string {
  const c = copy[locale];
  if (level === "easy") return c.oddsEasy;
  if (level === "moderate") return c.oddsModerate;
  if (level === "hard") return c.oddsHard;
  return c.oddsVeryHard;
}

export function saleOddsLabel(locale: Locale, level: OddsLevel): string {
  const c = copy[locale];
  if (level === "easy") return c.oddsHigh;
  if (level === "moderate") return c.oddsModerate;
  if (level === "hard") return c.oddsHard;
  return c.oddsVeryHard;
}

export function membershipChipLabel(locale: Locale, chip: "no" | "optional" | "yes_ballot"): string {
  const c = copy[locale];
  if (chip === "yes_ballot") return c.membershipChipYes;
  if (chip === "optional") return c.membershipChipOptional;
  return c.membershipChipNo;
}

export function idLabel(locale: Locale, level: IdCheckLevel): string {
  const c = copy[locale];
  if (level === "standard") return c.idStandard;
  if (level === "moderate") return c.idModerate;
  return c.idStrict;
}

export function accessLabel(locale: Locale, access: AccessStatus): string {
  const c = copy[locale];
  if (access === "face_value") return c.faceValueLikely;
  if (access === "member_window") return c.memberWindow;
  return c.hospitalityOnly;
}

const forumPainEs: Record<string, string> = {
  "city-and-travel-dates":
    "Quien viaja casi nunca busca por categorías abstractas como «normal o derbi»; empieza por la ciudad de destino (Londres, Madrid, Barcelona, Milán, Múnich) y las fechas exactas del fin de semana para ver los partidos reales mientras está allí.",
  "specific-fixture-release-window":
    "Los plazos de cada club cambian mucho (de 3–5 días antes del saque en el Real Madrid a 6–8 semanas más sorteo o membresía en Arsenal o Liverpool), y el turista suele perder la ventana o pagar una membresía innecesaria.",
  "sitting-together-and-neutral-sections":
    "Parejas y familias temen asientos separados en los intercambios oficiales o comprar en zonas de ultras o visitante, donde un aficionado neutral puede ser rechazado o increpado.",
  "avoiding-resale-scams-and-card-blocks":
    "El turista se quema con recargos de reventa no autorizada, códigos anulados o tarjetas extranjeras bloqueadas por 3-D Secure o geolocalización, y necesita saber qué colaboradores de hospitalidad y entradas están realmente autorizados por el club.",
  "id-passport-and-matchday-entry":
    "Las normas estrictas de coincidencia de nombre en Italia (Tessera / control de DNI en Serie A) y los controles esporádicos en España o Champions pillan desprevenido al turista si compra a nombre de otra persona.",
};

export function forumPain(locale: Locale, intentId: string, fallback: string): string {
  if (locale === "es") return forumPainEs[intentId] ?? fallback;
  return fallback;
}

export function tierLabel(locale: Locale, tier: "normal_league" | "big_derby" | "ucl_knockout"): string {
  if (locale === "es") {
    if (tier === "normal_league") return "Liga";
    if (tier === "big_derby") return "Partido grande / derbi";
    return "Eliminatoria de Champions";
  }
  if (tier === "normal_league") return "League";
  if (tier === "big_derby") return "Big match / derby";
  return "UCL knockout";
}
