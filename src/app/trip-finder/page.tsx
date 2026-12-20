import type { Metadata } from "next";
import { TripFinderPage } from "@/components/TripFinderPage";

export const metadata: Metadata = {
  title: "Trip Finder",
  description: "Search matches by city and travel dates, then check the legal face-value ticket route.",
  alternates: { canonical: "/trip-finder" },
};

export default function Page() {
  return <TripFinderPage />;
}
