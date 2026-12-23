"use client";

import Link from "@/components/LocaleLink";
import { useLanguage } from "@/components/LanguageProvider";
import { clubs } from "@/lib/clubs";
import type { Locale } from "@/lib/types";

type Block = { title: string; body: string };

const text: Record<Locale, { kicker: string; title: string; lead: string; blocks: Block[]; contact: string; guides: string }> = {
  en: {
    kicker: "Built by fans who hate touts",
    title: "About FaceValueFC",
    lead: `An independent guide to buying European football tickets at the club's own price. We cover ${clubs.length} clubs.`,
    blocks: [
      {
        title: "What we do",
        body: "We explain who can buy, when tickets go on sale and what they cost, then send you to the club's official ticket page. We do not sell tickets.",
      },
      {
        title: "Where the data comes from",
        body: "Our guides link to the official page behind each rule and show the date we read it. When a club does not confirm a price, we mark it as a guide price or leave it out.",
      },
      {
        title: "How we make money",
        body: "Some hotel, stadium-tour and P1 Travel hospitality links are affiliate links. We may earn a commission if you book, at no extra cost to you. Official club tickets come first, and we earn nothing from them.",
      },
      {
        title: "What we never link to",
        body: "Unauthorised resale sites or street sellers. Hospitality is always labelled as hospitality, never as a normal ticket.",
      },
    ],
    contact: "Seen something wrong or out of date? Write to",
    guides: "Premier League tickets without a membership",
  },
  es: {
    kicker: "Hecho por aficionados que odian la reventa",
    title: "Sobre FaceValueFC",
    lead: `Una guía independiente para comprar entradas de fútbol europeo al precio del club. Cubrimos ${clubs.length} clubes.`,
    blocks: [
      {
        title: "Qué hacemos",
        body: "Explicamos quién puede comprar, cuándo salen las entradas y cuánto cuestan, y te llevamos a la página oficial del club. No vendemos entradas.",
      },
      {
        title: "De dónde salen los datos",
        body: "Nuestras guías enlazan la página oficial de cada norma y muestran la fecha en que la leímos. Si un club no confirma un precio, lo marcamos como orientativo o lo dejamos fuera.",
      },
      {
        title: "Cómo ganamos dinero",
        body: "Algunos enlaces de hoteles, tours y hospitalidad de P1 Travel son de afiliación. Podemos cobrar una comisión si reservas, sin coste extra para ti. Las entradas oficiales van primero, y con ellas no ganamos nada.",
      },
      {
        title: "Qué no enlazamos nunca",
        body: "Webs de reventa no autorizada ni vendedores callejeros. La hospitalidad siempre aparece como hospitalidad, nunca como entrada normal.",
      },
    ],
    contact: "¿Has visto algo mal o desactualizado? Escribe a",
    guides: "Entradas de la Premier League sin ser socio",
  },
};

export function AboutPage() {
  const { locale } = useLanguage();
  const c = text[locale];
  return (
    <main id="content" className="london-guide about-page">
      <div className="wrap london-body">
        <header>
          <p className="eyebrow">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="london-answer">{c.lead}</p>
        </header>
        <dl className="london-faq">
          {c.blocks.map((block) => (
            <div key={block.title}>
              <dt>{block.title}</dt>
              <dd>{block.body}</dd>
            </div>
          ))}
        </dl>
        <p>
          {c.contact} <a href="mailto:hello@facevaluefc.com">hello@facevaluefc.com</a>
        </p>
        <p className="london-links">
          <Link href="/guides/premier-league-tickets-without-membership">{c.guides}</Link>
        </p>
      </div>
    </main>
  );
}
