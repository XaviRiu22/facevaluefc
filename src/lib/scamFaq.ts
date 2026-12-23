import type { Localized } from "@/lib/types";

export const scamFaq: Array<{ question: Localized; answer: Localized; source_url: string }> = [
  {
    question: {
      en: "What can go wrong with an unofficial Premier League ticket?",
      es: "¿Qué puede pasar con una entrada no oficial de la Premier League?",
    },
    answer: {
      en: "The Premier League warns that it may be fake, duplicated or cancelled, and that you could be refused entry.",
      es: "La Premier League avisa de que puede ser falsa, estar duplicada o cancelada, y de que pueden negarte el acceso.",
    },
    source_url: "https://www.premierleague.com/en/news/4790445/stb",
  },
  {
    question: {
      en: "Is a screenshot proof that a ticket is real?",
      es: "¿Una captura de pantalla demuestra que la entrada es real?",
    },
    answer: {
      en: "No. The Premier League says digital tickets can be fake, cancelled, copied or sent to several buyers.",
      es: "No. La Premier League dice que las entradas digitales pueden ser falsas, estar canceladas, copiarse o enviarse a varios compradores.",
    },
    source_url: "https://www.premierleague.com/en/news/4790445/stb",
  },
  {
    question: {
      en: "Is it legal to resell football tickets in England?",
      es: "¿Es legal revender entradas de fútbol en Inglaterra?",
    },
    answer: {
      en: "In England and Wales it is an offence to sell a ticket for a designated football match without written permission from the organisers.",
      es: "En Inglaterra y Gales es delito vender una entrada de un partido designado sin permiso escrito de los organizadores.",
    },
    source_url: "https://www.legislation.gov.uk/ukpga/1994/33/section/166",
  },
];
