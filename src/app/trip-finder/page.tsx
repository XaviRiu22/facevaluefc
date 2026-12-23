import { TripFinderView, tripFinderMetadata } from "@/views/TripFinderView";

export const metadata = tripFinderMetadata("en");

export default function Page() {
  return <TripFinderView locale="en" />;
}
