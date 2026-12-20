import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { fixtures, media } from "@/lib/media";
import { site } from "@/lib/site";

export default function Page() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: "Official face-value football tickets and matchday travel guides across Europe.",
    inLanguage: ["en", "es"],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which football matches are on while I travel in Europe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `FaceValueFC lists ${fixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to} across ${clubs.length} top European clubs.`,
        },
      },
      {
        "@type": "Question",
        name: "Does FaceValueFC sell tickets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. FaceValueFC is an independent guide linking only to official club portals and authorized partners.",
        },
      },
    ],
  };
  return (
    <>
      <JsonLd data={[website, faq]} />
      <HomePage />
    </>
  );
}
