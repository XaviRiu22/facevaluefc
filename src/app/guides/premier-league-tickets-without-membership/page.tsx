import { PremierLeagueView, premierLeagueMetadata } from "@/views/PremierLeagueView";

export const metadata = premierLeagueMetadata("en");

export default function Page() {
  return <PremierLeagueView locale="en" />;
}
