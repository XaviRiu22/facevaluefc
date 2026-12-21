import { clubs } from "@/lib/clubs";
import type { Club, Locale } from "@/lib/types";

export type ScamVerdictKind = "official" | "authorized" | "high_risk";

export type ScamCheckResult = {
  kind: ScamVerdictKind;
  title: { en: string; es: string };
  advice: { en: string; es: string };
  club?: Club;
  officialUrl?: string;
};

const AUTHORIZED_HOSTS = [
  { host: "p1travel.com", name: "P1 Travel" },
  { host: "getyourguide.com", name: "GetYourGuide" },
  { host: "booking.com", name: "Booking.com" },
];

const HIGH_RISK_HOSTS = [
  "stubhub.com",
  "stubhub.co.uk",
  "viagogo.com",
  "viagogo.co.uk",
  "vividseats.com",
  "seatgeek.com",
  "ticketswap.com",
  "ticombo.com",
  "footballticketnet.com",
  "livefootballtickets.com",
];

const HIGH_RISK_PATTERNS = [
  /stubhub/i,
  /viagogo/i,
  /bank transfer/i,
  /transferencia/i,
  /paypal friends/i,
  /western union/i,
  /\bdm\b/i,
  /direct message/i,
  /mensaje directo/i,
  /whatsapp/i,
  /telegram/i,
  /pdf/i,
  /screenshot/i,
  /captura/i,
  /shared login/i,
  /cuenta prestada/i,
  /facebook marketplace/i,
  /twitter/i,
  /\bx\.com\b/i,
  /asking for bank/i,
];

function hostFromInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".")) return null;
    return url.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    const guess = trimmed
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0]
      .split("?")[0];
    return guess.includes(".") ? guess : null;
  }
}

function hostMatches(host: string, candidate: string): boolean {
  return host === candidate || host.endsWith(`.${candidate}`);
}

function clubHosts(club: Club): string[] {
  const hosts = new Set<string>();
  try {
    hosts.add(new URL(club.official_ticket_url).hostname.replace(/^www\./i, "").toLowerCase());
  } catch {
    // Ignore malformed dataset URLs.
  }
  const extras: Record<string, string[]> = {
    "real-madrid": ["realmadrid.com"],
    "fc-barcelona": ["fcbarcelona.com", "fcbarcelona.cat"],
    "atletico-madrid": ["atleticodemadrid.com"],
    "sevilla-fc": ["sevillafc.es", "sevillafc.com"],
    "real-betis": ["realbetisbalompie.es", "realbetisbalompie.com"],
    "athletic-club": ["athletic-club.eus"],
    "valencia-cf": ["valenciacf.com"],
    "real-sociedad": ["realsociedad.eus"],
    arsenal: ["arsenal.com"],
    liverpool: ["liverpoolfc.com"],
    "manchester-city": ["mancity.com"],
    "manchester-united": ["manutd.com"],
    chelsea: ["chelseafc.com"],
    "tottenham-hotspur": ["tottenhamhotspur.com"],
    "newcastle-united": ["newcastleunited.com"],
    "aston-villa": ["avfc.co.uk"],
    "ac-milan": ["acmilan.com"],
    "inter-milan": ["inter.it"],
    juventus: ["juventus.com"],
    "as-roma": ["asroma.com"],
    napoli: ["sscnapoli.it", "ticketone.it"],
    "bayern-munich": ["fcbayern.com"],
    "borussia-dortmund": ["bvb.de"],
    psg: ["psg.fr"],
    ajax: ["ajax.nl"],
    "leeds-united": ["leedsunited.com"],
    celtic: ["celticfc.com", "celticfc.co.uk"],
    rangers: ["rangers.co.uk"],
    "west-ham": ["whufc.com", "eticketing.co.uk"],
  };
  for (const extra of extras[club.id] ?? []) hosts.add(extra);
  return [...hosts];
}

function findOfficialClub(host: string): Club | undefined {
  return clubs.find((club) => clubHosts(club).some((candidate) => hostMatches(host, candidate)));
}

function findClubMention(text: string): Club | undefined {
  const hay = text.toLowerCase();
  return clubs.find((club) => {
    const tokens = [club.name, club.id.replace(/-/g, " "), club.stadium, club.city]
      .map((value) => value.toLowerCase())
      .filter((value) => value.length > 3);
    return tokens.some((token) => hay.includes(token));
  });
}

export function checkSeller(raw: string): ScamCheckResult | null {
  const input = raw.trim();
  if (!input) return null;

  const host = hostFromInput(input);
  const mentionedClub = findClubMention(input);

  if (host) {
    const official = findOfficialClub(host);
    if (official) {
      return {
        kind: "official",
        club: official,
        officialUrl: official.official_ticket_url,
        title: { en: "Official Club Portal", es: "Portal oficial del club" },
        advice: {
          en: `${host} is the official ${official.name} ticket route. Buy only on ${official.official_ticket_url} and keep a backup card ready for 3-D Secure.`,
          es: `${host} es la vía oficial de entradas del ${official.name}. Compra solo en ${official.official_ticket_url} y ten una tarjeta de respaldo para el 3-D Secure.`,
        },
      };
    }

    const partner = AUTHORIZED_HOSTS.find((item) => hostMatches(host, item.host));
    if (partner) {
      return {
        kind: "authorized",
        club: mentionedClub,
        officialUrl: mentionedClub?.official_ticket_url,
        title: { en: "Authorized Hospitality / Partner", es: "Hospitalidad / colaborador autorizado" },
        advice: {
          en: `${partner.name} is an authorized FaceValueFC partner for hospitality, stadium tours, or hotels. It does not replace the club box office for face-value seats.`,
          es: `${partner.name} es un colaborador autorizado de FaceValueFC para hospitalidad, tours o hoteles. No sustituye la taquilla del club para entradas a precio oficial.`,
        },
      };
    }

    if (HIGH_RISK_HOSTS.some((item) => hostMatches(host, item))) {
      return {
        kind: "high_risk",
        club: mentionedClub,
        officialUrl: mentionedClub?.official_ticket_url,
        title: { en: "High Risk / Unauthorized Resale", es: "Alto riesgo / reventa no autorizada" },
        advice: {
          en: `${host} is an unauthorized resale marketplace. Clubs regularly cancel those barcodes. Use the official club portal${mentionedClub ? ` for ${mentionedClub.name}` : ""} instead.`,
          es: `${host} es un mercado de reventa no autorizada. Los clubes anulan esos códigos con frecuencia. Usa el portal oficial${mentionedClub ? ` del ${mentionedClub.name}` : ""}.`,
        },
      };
    }
  }

  if (HIGH_RISK_PATTERNS.some((pattern) => pattern.test(input))) {
    return {
      kind: "high_risk",
      club: mentionedClub,
      officialUrl: mentionedClub?.official_ticket_url,
      title: { en: "High Risk / Unauthorized Resale", es: "Alto riesgo / reventa no autorizada" },
      advice: {
        en: "Bank transfers, social-media DMs, PDF screenshots, and shared logins are classic ticket scams. Walk away and buy only on the official club portal.",
        es: "Las transferencias, los MD en redes, las capturas PDF y las cuentas prestadas son estafas clásicas. No pagues y compra solo en el portal oficial del club.",
      },
    };
  }

  if (mentionedClub && /official|taquilla|box office|portal/i.test(input)) {
    return {
      kind: "official",
      club: mentionedClub,
      officialUrl: mentionedClub.official_ticket_url,
      title: { en: "Official Club Portal", es: "Portal oficial del club" },
      advice: {
        en: `Use the official ${mentionedClub.name} box office at ${mentionedClub.official_ticket_url}.`,
        es: `Usa la taquilla oficial del ${mentionedClub.name} en ${mentionedClub.official_ticket_url}.`,
      },
    };
  }

  return {
    kind: "high_risk",
    club: mentionedClub,
    officialUrl: mentionedClub?.official_ticket_url,
    title: { en: "High Risk / Unauthorized Resale", es: "Alto riesgo / reventa no autorizada" },
    advice: {
      en: "This seller is not a verified official club portal or authorized partner. Treat it as high risk and buy only through the club box office.",
      es: "Este vendedor no es un portal oficial verificado ni un colaborador autorizado. Trátalo como alto riesgo y compra solo en la taquilla del club.",
    },
  };
}

export function verdictLabel(locale: Locale, result: ScamCheckResult): string {
  return result.title[locale];
}
