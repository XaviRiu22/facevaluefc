import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CrestTicker } from "@/components/CrestTicker";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { affiliateConfig, travelpayoutsDriveScript } from "@/config/affiliates";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "FaceValueFC — Official face-value football tickets across Europe",
    template: "%s · FaceValueFC",
  },
  description:
    "Find real upcoming fixtures and the legal face-value ticket route for Europe’s top 25 clubs. Official portals only.",
  applicationName: "FaceValueFC",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          defer
          src="https://widget.getyourguide.com/dist/pa.umd.production.min.js"
          data-gyg-partner-id={affiliateConfig.getYourGuide.partnerId}
        />
        <script
          {...{
            nowprocket: "",
            "seraph-accel-crit": "1",
          }}
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
          data-no-defer="1"
          data-cmp-ab="2"
          dangerouslySetInnerHTML={{ __html: travelpayoutsDriveScript }}
        />
      </head>
      <body className={jakarta.variable}>
        <LanguageProvider>
          <a className="skip-link" href="#content">
            Skip to content
          </a>
          <CrestTicker />
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
