import { FixturesView, fixturesMetadata } from "@/views/FixturesView";

export const metadata = fixturesMetadata("en");

export default function Page() {
  return <FixturesView locale="en" />;
}
