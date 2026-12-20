import type { Metadata } from "next";
import { ScamCheckPage } from "@/components/ScamCheckPage";

export const metadata: Metadata = {
  title: "Scam Check",
  description: "Forum-driven checks for sale windows, sitting together, foreign cards, ID rules, and unauthorized resale.",
  alternates: { canonical: "/scam-check" },
};

export default function Page() {
  return <ScamCheckPage />;
}
