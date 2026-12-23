import { FixturesView, fixturesMetadata } from "@/views/FixturesView";

export const metadata = fixturesMetadata("es");

export default function Page() {
  return <FixturesView locale="es" />;
}
