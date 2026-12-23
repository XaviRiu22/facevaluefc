import { BoxingDayView, boxingDayMetadata } from "@/views/BoxingDayView";

export const metadata = boxingDayMetadata("en");

export default function Page() {
  return <BoxingDayView locale="en" />;
}
