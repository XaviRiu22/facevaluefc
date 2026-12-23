import { LondonJanuaryView, londonJanuaryMetadata } from "@/views/LondonJanuaryView";

export const metadata = londonJanuaryMetadata("es");

export default function Page() {
  return <LondonJanuaryView locale="es" />;
}
