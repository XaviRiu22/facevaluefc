import type { Metadata } from "next";
import { ScamCheckPage } from "@/components/ScamCheckPage";
import { JsonLd } from "@/components/JsonLd";
import { forumIntents } from "@/lib/media";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Scam Check",
  description: "Forum-driven checks for sale windows, sitting together, foreign cards, ID rules, and unauthorized resale.",
  alternates: { canonical: canonicalUrl("/scam-check/") },
};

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
            mainEntity: forumIntents.map((intent) => ({
              "@type": "Question",
              name: intent.query_pattern_en,
              acceptedAnswer: { "@type": "Answer", text: intent.real_user_pain },
            })),
          },
        ]}
      />
      <ScamCheckPage />
    </>
  );
}
