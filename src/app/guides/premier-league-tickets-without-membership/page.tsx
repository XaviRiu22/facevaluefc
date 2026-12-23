import { JsonLd } from "@/components/JsonLd";
import { PremierLeagueGuidePage } from "@/components/PremierLeagueGuidePage";
import { premierLeagueGuide, premierLeagueGuidePath, premierLeagueGuideTitle } from "@/lib/premierLeagueGuide";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const url = canonicalUrl(premierLeagueGuidePath);
const description =
  "Which Premier League clubs sell tickets without a membership in 2026/27, what each membership costs, and the official page behind every rule.";

export const metadata = pageMetadata({
  path: premierLeagueGuidePath,
  title: "Premier League Tickets Without a Membership (2026/27)",
  description,
  type: "article",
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
              { "@type": "ListItem", position: 1, name: site.name, item: canonicalUrl("/") },
              { "@type": "ListItem", position: 2, name: premierLeagueGuideTitle, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: premierLeagueGuideTitle,
            description,
            url,
            mainEntityOfPage: url,
            image: `${site.url}/stadiums/aston-villa-1280.webp`,
            datePublished: premierLeagueGuide.checked,
            dateModified: premierLeagueGuide.checked,
            author: { "@type": "Organization", name: site.name, url: canonicalUrl("/about/") },
            publisher: { "@type": "Organization", name: site.name, url: canonicalUrl("/") },
            citation: premierLeagueGuide.clubs.map((club) => club.source_url),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: premierLeagueGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question.en,
              acceptedAnswer: { "@type": "Answer", text: item.answer.en },
            })),
          },
        ]}
      />
      <PremierLeagueGuidePage />
    </>
  );
}
