import { TripFinderView, tripFinderMetadata } from "@/views/TripFinderView";

export const metadata = tripFinderMetadata("es");

export default function Page() {
  return <TripFinderView locale="es" />;
}
