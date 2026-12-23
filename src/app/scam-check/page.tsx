import { ScamCheckView, scamCheckMetadata } from "@/views/ScamCheckView";

export const metadata = scamCheckMetadata("en");

export default function Page() {
  return <ScamCheckView locale="en" />;
}
