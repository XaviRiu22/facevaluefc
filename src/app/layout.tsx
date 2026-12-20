import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CrestTicker } from "@/components/CrestTicker";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { affiliateConfig, travelpayoutsDriveScript } from "@/config/affiliates";
import { canonicalUrl, ogImage } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const defaultTitle = "FaceValueFC — Official face-value football tickets across Europe";
const defaultDescription =
  "Find real upcoming fixtures and the legal face-value ticket route for Europe’s top 25 clubs. Official portals only.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s · FaceValueFC",
  },
  description: defaultDescription,
  applicationName: "FaceValueFC",
  alternates: { canonical: canonicalUrl("/") },
  openGraph: {
    type: "website",
    siteName: "FaceValueFC",
    url: "https://facevaluefc.com/",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage.url],
  },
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
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "7477e763f82a49a39d367505a36ece4b"}'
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
