import { ScamCheckView, scamCheckMetadata } from "@/views/ScamCheckView";

export const metadata = scamCheckMetadata("es");

export default function Page() {
  return <ScamCheckView locale="es" />;
}
