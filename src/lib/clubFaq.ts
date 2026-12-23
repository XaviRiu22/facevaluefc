import { officialTicketUrl } from "@/config/affiliates";
import { formatPriceRange, isPriceVerified, membershipCost } from "@/lib/clubs";
import type { Club, Locale } from "@/lib/types";

export type ClubFaqItem = {
  question: string;
  answer: string;
};

function membershipAnswer(club: Club, locale: Locale): string {
  const portal = officialTicketUrl(club);
  const cost = membershipCost(club, locale);
  const hospitality = club.p1_travel_url
    ? locale === "es"
      ? ` Si la venta general está cerrada, P1 Travel es hospitalidad oficial autorizada, no reventa.`
      : ` If general sale is closed, P1 Travel is Official Authorised Hospitality, not unauthorised resale.`
    : "";

  if (locale === "es") {
    if (club.membership_required.required) {
      return `La membresía de ${club.name} es obligatoria para la venta a precio de taquilla${cost ? ` (${cost})` : ""}. ${club.membership_required.note.es} Los turistas deben usar el portal oficial ${portal} y las ventanas de socio o sorteo verificadas.${hospitality} FaceValueFC no enlaza a reventa no autorizada.`;
    }
    return `La membresía de ${club.name} no es obligatoria para comprar a precio de taquilla${cost ? `; hay una opción de pago (${cost})` : ""}. ${club.membership_required.note.es} ${club.tourist_odds.normal_league.reason.es} Compra solo en el portal oficial ${portal}.${hospitality}`;
  }

  if (club.membership_required.required) {
    return `${club.name} membership is required for face-value tickets${cost ? ` (${cost})` : ""}. ${club.membership_required.note.en} Tourists should use the official portal ${portal} and the verified member or ballot windows.${hospitality} FaceValueFC does not link to unauthorised resale.`;
  }
  return `${club.name} membership is not mandatory for face-value tickets${cost ? `; a paid option exists (${cost})` : ""}. ${club.membership_required.note.en} ${club.tourist_odds.normal_league.reason.en} Buy only on the official portal ${portal}.${hospitality}`;
}

function priceAnswer(club: Club, locale: Locale): string {
  const normal = formatPriceRange(club.face_value_range.normal_match, locale);
  const big = formatPriceRange(club.face_value_range.big_match, locale);
  const european = club.face_value_range.european_match
    ? formatPriceRange(club.face_value_range.european_match, locale)
    : null;
  if (!isPriceVerified(club)) {
    return locale === "es"
      ? `No hemos podido confirmar los precios actuales en la web de ${club.name}. Como orientación, calcula ${normal} en un partido normal y ${big} en un partido grande${european ? `; ${european} en un partido europeo` : ""}. Mira el precio real en ${officialTicketUrl(club)} antes de reservar viaje.`
      : `We could not confirm current prices on the ${club.name} website. As a guide only, expect ${normal} for a normal match and ${big} for a big match${european ? `; ${european} for a European match` : ""}. Check the live price on ${officialTicketUrl(club)} before you book travel.`;
  }
  if (locale === "es") {
    return `El rango oficial verificado de ${club.name} es ${normal} en un partido normal y ${big} en un partido grande${european ? `; ${european} en un partido europeo` : ""}. Confirma el precio vigente en ${officialTicketUrl(club)} antes de viajar.`;
  }
  return `The verified official ${club.name} face-value range is ${normal} for a normal match and ${big} for a big match${european ? `; ${european} for a European match` : ""}. Confirm the live price on ${officialTicketUrl(club)} before you travel.`;
}

function resaleAnswer(club: Club, locale: Locale): string {
  if (locale === "es") {
    return `No. Viagogo y StubHub no son vendedores autorizados de ${club.name}. Los códigos pueden anularse en el torno y los precios suelen estar inflados. FaceValueFC enlaza solo a la taquilla oficial (${officialTicketUrl(club)}) y, cuando procede, a hospitalidad oficial autorizada de P1 Travel.`;
  }
  return `No. Viagogo and StubHub are not authorised sellers for ${club.name}. Barcodes can be cancelled at the turnstile and prices are often inflated. FaceValueFC links only to the official box office (${officialTicketUrl(club)}) and, where listed, P1 Travel Official Authorised Hospitality.`;
}

function saleAnswer(club: Club, locale: Locale): string {
  return locale === "es" ? club.general_sale_window.es : club.general_sale_window.en;
}

export function clubFaqItems(club: Club, locale: Locale = "en"): ClubFaqItem[] {
  if (locale === "es") {
    return [
      {
        question: `¿Cómo pueden los turistas comprar entradas del ${club.name} sin membresía?`,
        answer: membershipAnswer(club, locale),
      },
      {
        question: `¿Cuánto cuestan las entradas oficiales del ${club.name} a precio de taquilla?`,
        answer: priceAnswer(club, locale),
      },
      {
        question: `¿Es seguro Viagogo o StubHub para entradas del ${club.name}?`,
        answer: resaleAnswer(club, locale),
      },
      {
        question: `¿Cuándo salen a la venta las entradas del ${club.name}?`,
        answer: saleAnswer(club, locale),
      },
    ];
  }

  return [
    {
      question: `How can tourists buy ${club.name} tickets without membership?`,
      answer: membershipAnswer(club, locale),
    },
    {
      question: `How much do official ${club.name} tickets cost at face value?`,
      answer: priceAnswer(club, locale),
    },
    {
      question: `Is Viagogo or StubHub safe for ${club.name} tickets?`,
      answer: resaleAnswer(club, locale),
    },
    {
      question: `When do ${club.name} tickets go on sale?`,
      answer: saleAnswer(club, locale),
    },
  ];
}

export function clubFaqJsonLd(club: Club, locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: clubFaqItems(club, locale).map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
