import type { Metadata } from "next";
import { FixturesPage } from "@/components/FixturesPage";

export const metadata: Metadata = {
  title: "Upcoming fixtures",
  description: "Real upcoming home fixtures for Europe’s top 25 clubs, with tourist ticket-access verdicts.",
  alternates: { canonical: "/fixtures" },
};

export default function Page() {
  return <FixturesPage />;
}
