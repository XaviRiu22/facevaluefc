import { ClubsView, clubsMetadata } from "@/views/ClubsView";

export const metadata = clubsMetadata("es");

export default function Page() {
  return <ClubsView locale="es" />;
}
