import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LondonGuidePage } from "@/components/LondonGuidePage";
import { londonGuide, londonGuidePath, londonGuideTitle } from "@/lib/londonGuide";
import { canonicalUrl, ogImage } from "@/lib/seo";
import { site } from "@/lib/site";

const url = canonicalUrl(londonGuidePath);
const description =
  "January 2027 matches in London on general sale, with adult prices and official club links, plus which clubs ask for a membership.";

export const metadata: Metadata = {
  title: londonGuideTitle,
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", url, title: londonGuideTitle, description, images: [ogImage] },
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
              { "@type": "ListItem", position: 2, name: londonGuideTitle, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: londonGuideTitle,
            description,
            url,
            mainEntityOfPage: url,
            image: `${site.url}/stadiums/west-ham-1280.webp`,
            datePublished: londonGuide.checked,
            dateModified: londonGuide.checked,
            author: { "@type": "Organization", name: site.name, url: canonicalUrl("/") },
            publisher: { "@type": "Organization", name: site.name, url: canonicalUrl("/") },
            citation: [
              ...new Set([...londonGuide.matches, ...londonGuide.member_clubs].map((item) => item.source_url)),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: londonGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question.en,
              acceptedAnswer: { "@type": "Answer", text: item.answer.en },
            })),
          },
        ]}
      />
      <LondonGuidePage />
    </>
  );
}
