import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { BoxingDayGuidePage } from "@/components/BoxingDayGuidePage";
import { boxingDayGuide, boxingDayGuidePath, boxingDayGuideTitle } from "@/lib/boxingDayGuide";
import { canonicalUrl, ogImage } from "@/lib/seo";
import { site } from "@/lib/site";

const url = canonicalUrl(boxingDayGuidePath);
const description =
  "Which matches from 26 to 30 December 2026 are on general sale, members only or sold out, with official prices, club links and Boxing Day trains.";

export const metadata: Metadata = {
  title: boxingDayGuideTitle,
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", url, title: boxingDayGuideTitle, description, images: [ogImage] },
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
              { "@type": "ListItem", position: 1, name: site.name, item: canonicalUrl("/") },
              { "@type": "ListItem", position: 2, name: boxingDayGuideTitle, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: boxingDayGuideTitle,
            description,
            url,
            mainEntityOfPage: url,
            image: `${site.url}/stadiums/west-ham-1280.webp`,
            datePublished: boxingDayGuide.checked,
            dateModified: boxingDayGuide.checked,
            author: { "@type": "Organization", name: site.name, url: canonicalUrl("/") },
            publisher: { "@type": "Organization", name: site.name, url: canonicalUrl("/") },
            citation: [
              ...new Set([...boxingDayGuide.matches, ...boxingDayGuide.travel].map((item) => item.source_url)),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: boxingDayGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question.en,
              acceptedAnswer: { "@type": "Answer", text: item.answer.en },
            })),
          },
        ]}
      />
      <BoxingDayGuidePage />
    </>
  );
}
