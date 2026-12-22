import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { media, upcomingFixtures } from "@/lib/media";
import { canonicalUrl, ogImage } from "@/lib/seo";

const brandDescription =
  "Official football ticket face-value prices, club box-office links, membership rules, and authorised hospitality for 29 European clubs.";

export default function Page() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FaceValueFC",
    alternateName: "FaceValue FC",
    url: "https://facevaluefc.com",
    logo: "https://facevaluefc.com/icon-512.png",
    email: "hello@facevaluefc.com",
    description: brandDescription,
    sameAs: ["https://x.com/facevaluefc", "https://www.reddit.com/user/FaceValueFC/"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FaceValueFC",
    alternateName: "FaceValue FC",
    url: "https://facevaluefc.com",
    description: brandDescription,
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
        name: "What is FaceValueFC?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FaceValueFC is an independent guide to official football tickets and face-value prices. It is not EA Sports FC, FIFA, or Ultimate Team.",
        },
      },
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
