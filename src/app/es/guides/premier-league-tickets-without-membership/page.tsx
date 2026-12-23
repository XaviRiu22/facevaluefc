import { PremierLeagueView, premierLeagueMetadata } from "@/views/PremierLeagueView";

export const metadata = premierLeagueMetadata("es");

export default function Page() {
  return <PremierLeagueView locale="es" />;
}
