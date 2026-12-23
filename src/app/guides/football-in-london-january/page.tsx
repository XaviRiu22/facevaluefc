import { LondonJanuaryView, londonJanuaryMetadata } from "@/views/LondonJanuaryView";

export const metadata = londonJanuaryMetadata("en");

export default function Page() {
  return <LondonJanuaryView locale="en" />;
}
