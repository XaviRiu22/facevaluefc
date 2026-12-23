import { ScamCheckPage } from "@/components/ScamCheckPage";
import { JsonLd } from "@/components/JsonLd";
import { scamFaq } from "@/lib/scamFaq";
import { canonicalUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/scam-check/",
  title: "Is This Football Ticket Site Legit? Free Scam Check",
  description: "Paste a ticket website or describe the seller. See at once if it is an official club site, an authorised partner or a high-risk reseller.",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: canonicalUrl("/") },
              { "@type": "ListItem", position: 2, name: "Scam Check", item: canonicalUrl("/scam-check/") },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: scamFaq.map((item) => ({
              "@type": "Question",
              name: item.question.en,
              acceptedAnswer: { "@type": "Answer", text: item.answer.en },
            })),
          },
        ]}
      />
      <ScamCheckPage />
    </>
  );
}
