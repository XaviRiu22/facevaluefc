import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { media, upcomingFixtures } from "@/lib/media";
import { canonicalUrl, ogImage } from "@/lib/seo";
import { site } from "@/lib/site";

export default function Page() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FaceValueFC",
    url: "https://facevaluefc.com/",
    logo: "https://facevaluefc.com/og-default.png",
    email: "hello@facevaluefc.com",
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: canonicalUrl("/"),
    description: "Official face-value football tickets and matchday travel guides across Europe.",
    inLanguage: ["en", "es"],
    publisher: { "@type": "Organization", name: "FaceValueFC", url: canonicalUrl("/") },
    image: ogImage.url,
    potentialAction: {
      "@type": "SearchAction",
      target: "https://facevaluefc.com/clubs/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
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
          text: `FaceValueFC lists ${upcomingFixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to} across ${clubs.length} top European clubs.`,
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
      <JsonLd data={[organization, website, faq]} />
      <HomePage />
    </>
  );
}
