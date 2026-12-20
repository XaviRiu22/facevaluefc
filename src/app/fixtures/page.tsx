import type { Metadata } from "next";
import { FixturesPage } from "@/components/FixturesPage";
import { JsonLd } from "@/components/JsonLd";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Upcoming fixtures",
  description: "Real upcoming home fixtures for Europe’s top 25 clubs, with tourist ticket-access verdicts.",
  alternates: { canonical: canonicalUrl("/fixtures/") },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "FaceValueFC", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: "Fixtures", item: canonicalUrl("/fixtures/") },
          ],
        }}
      />
      <FixturesPage />
    </>
  );
}
