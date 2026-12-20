import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubRedirectView } from "@/components/ClubRedirectView";
import { clubs, getClub } from "@/lib/clubs";
import { canonicalUrl } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return clubs.map((club) => ({ id: club.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const club = getClub(id);
  if (!club) return { title: "Club not found", robots: { index: false, follow: true } };
  const canonical = canonicalUrl(`/clubs/${club.id}/`);
  return {
    title: `${club.name} tickets`,
    robots: { index: false, follow: true },
    alternates: { canonical },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const club = getClub(id);
  if (!club) notFound();
  const target = `/clubs/${club.id}/`;
  const canonical = canonicalUrl(`/clubs/${club.id}/`);

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <link rel="canonical" href={canonical} />
      <ClubRedirectView name={club.name} target={target} canonical={canonical} />
    </>
  );
}
