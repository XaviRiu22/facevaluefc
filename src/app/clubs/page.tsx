import { ClubsView, clubsMetadata } from "@/views/ClubsView";

export const metadata = clubsMetadata("en");

export default function Page() {
  return <ClubsView locale="en" />;
}
