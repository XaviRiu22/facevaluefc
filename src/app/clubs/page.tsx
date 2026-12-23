import { ClubsPage } from "@/components/ClubsPage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { canonicalUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/clubs/",
  title: "Football Club Ticket Guides: 29 European Clubs",
  description: "How to buy official tickets at 29 European clubs, from Real Madrid to Arsenal: prices, sale dates, membership rules and how hard it is for visitors.",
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
              { "@type": "ListItem", position: 2, name: "Clubs", item: canonicalUrl("/clubs/") },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "FaceValueFC European club ticket guides",
            numberOfItems: clubs.length,
            itemListElement: clubs.map((club, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: canonicalUrl(`/clubs/${club.id}/`),
              name: club.name,
            })),
          },
        ]}
      />
      <ClubsPage />
    </>
  );
}
