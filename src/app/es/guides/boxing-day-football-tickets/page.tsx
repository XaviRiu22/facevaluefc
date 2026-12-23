import { BoxingDayView, boxingDayMetadata } from "@/views/BoxingDayView";

export const metadata = boxingDayMetadata("es");

export default function Page() {
  return <BoxingDayView locale="es" />;
}
