import type { Metadata } from "next";
import { ClubView, clubMetadata, clubParams } from "@/views/ClubView";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = clubParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return clubMetadata((await params).slug, "en");
}

export default async function Page({ params }: Props) {
  return <ClubView slug={(await params).slug} locale="en" />;
}
